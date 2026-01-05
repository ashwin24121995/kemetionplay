const Module = require('../models/Module');
const Quiz = require('../models/Quiz');
const Progress = require('../models/Progress');

exports.getAllModules = async (req, res) => {
  try {
    const modules = await Module.getAll();
    let userProgress = [];

    if (req.session.userId) {
      userProgress = await Progress.getUserProgress(req.session.userId);
    }

    res.render('modules/index', {
      title: 'Learning Modules - Kemetion Play',
      modules,
      userProgress,
      isLoggedIn: !!req.session.userId
    });
  } catch (error) {
    console.error('Error fetching modules:', error);
    res.status(500).send('Error loading modules');
  }
};

exports.getModuleDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const module = await Module.getWithQuiz(id);

    if (!module) {
      return res.status(404).send('Module not found');
    }

    let userProgress = null;
    if (req.session.userId) {
      userProgress = await Progress.getOrCreate(req.session.userId, id);
      // Update status to In Progress
      await Progress.updateStatus(req.session.userId, id, 'In Progress');
    }

    res.render('modules/view', {
      title: `${module.title} - Kemetion Play`,
      module,
      userProgress,
      isLoggedIn: !!req.session.userId
    });
  } catch (error) {
    console.error('Error fetching module:', error);
    res.status(500).send('Error loading module');
  }
};

exports.getQuiz = async (req, res) => {
  try {
    const { moduleId } = req.params;

    if (!req.session.userId) {
      return res.redirect('/auth/login?next=/modules/' + moduleId + '/quiz');
    }

    const module = await Module.getById(moduleId);
    if (!module) {
      return res.status(404).send('Module not found');
    }

    const quiz = await Quiz.getByModuleId(moduleId);
    if (!quiz) {
      return res.status(404).send('Quiz not found');
    }

    const quizWithQuestions = await Quiz.getWithQuestions(quiz.id);

    res.render('modules/quiz', {
      title: `${module.title} - Quiz - Kemetion Play`,
      module,
      quiz: quizWithQuestions,
      isLoggedIn: true
    });
  } catch (error) {
    console.error('Error fetching quiz:', error);
    res.status(500).send('Error loading quiz');
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    const { moduleId, quizId } = req.params;
    const { answers } = req.body;

    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const quiz = await Quiz.getWithQuestions(quizId);
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    let correctCount = 0;
    const responses = [];

    for (const question of quiz.questions) {
      const userAnswer = parseInt(answers[question.id]);
      const isCorrect = userAnswer === question.correct_option_index;

      if (isCorrect) correctCount++;

      // Record response
      await Quiz.recordResponse(req.session.userId, question.id, userAnswer, isCorrect);

      responses.push({
        questionId: question.id,
        userAnswer,
        isCorrect,
        explanation: question.explanation
      });
    }

    const score = (correctCount / quiz.questions.length) * 100;

    // Update user progress
    await Progress.updateScore(req.session.userId, moduleId, score);

    res.json({
      success: true,
      score: Math.round(score),
      correctCount,
      totalQuestions: quiz.questions.length,
      responses
    });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({ error: 'Error submitting quiz' });
  }
};

exports.getUserProgress = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const progress = await Progress.getUserProgress(req.session.userId);
    const stats = await Progress.getCompletionStats(req.session.userId);

    res.json({
      progress,
      stats
    });
  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ error: 'Error fetching progress' });
  }
};

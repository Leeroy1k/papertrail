const service = require('./overtime.service');

function startOvertime(req, res) {
  const { workerName, comment } = req.body;

  if (!workerName) {
    return res.status(400).json({ error: 'workerName is required' });
  }

  const log = service.createLog({ workerName, comment });
  res.status(201).json(log);
}

function listOvertime(req, res) {
  res.json(service.getAllLogs());
}

module.exports = { startOvertime, listOvertime };
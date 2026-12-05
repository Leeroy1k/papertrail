const logs = [];
let nextId = 1;

function createLog({ workerName, comment }) {
  const log = {
    id: nextId++,
    workerName,
    comment: comment || '',
    startTime: new Date().toISOString(),
    endTime: null,
    status: 'pending',
  };
  logs.push(log);
  return log;
}

function getAllLogs() {
  return logs;
}

module.exports = { createLog, getAllLogs };
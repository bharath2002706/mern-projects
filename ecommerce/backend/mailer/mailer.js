const sendMail = async (to, subject, html) => {
  console.log(`Mock email to ${to}: ${subject} - ${html}`);
  return Promise.resolve();
};

module.exports = sendMail;

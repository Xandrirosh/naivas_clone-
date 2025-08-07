const verifyEmailTemplate = ({ name, url }) => {
  return `
    <p>Dear ${name},</p>
    <p>Thank you for registering with Minimart.</p>
    <a href="${url}" style="display:inline-block; background:blue; color:white; padding:10px 20px; text-decoration:none; border-radius:5px;">
      Verify Email
    </a>
  `;
};

export default verifyEmailTemplate;
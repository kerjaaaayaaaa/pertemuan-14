/**
 * Memverifikasi kredensial login pengguna menggunakan password dari environment.
 * @param {string} username - Username yang dimasukkan pengguna.
 * @param {string} password - Password yang dimasukkan pengguna.
 * @returns {boolean} True jika kredensial valid, false jika tidak.
 */
function authenticateUser(username, password) {
  if (typeof username !== "string" || typeof password !== "string") {
    return false;
  }

  const normalizedUsername = username.trim();
  if (!normalizedUsername || !password) {
    return false;
  }

  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedPassword) {
    return false;
  }

  return normalizedUsername === "admin" && password === expectedPassword;
}

module.exports = {
  authenticateUser,
};

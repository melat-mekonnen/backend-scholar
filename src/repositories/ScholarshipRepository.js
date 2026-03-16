const { query } = require("../infra/db/neonClient");

class ScholarshipRepository {
  async getDefaultRecommended(limit = 3) {
    const result = await query(
      `SELECT id, title, country, deadline
       FROM scholarships
       WHERE is_recommended_default = TRUE
       ORDER BY deadline ASC
       LIMIT $1`,
      [limit]
    );
    return result.rows;
  }
}

module.exports = { ScholarshipRepository };


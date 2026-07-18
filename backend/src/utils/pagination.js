const paginate = (page = 1, limit = 10) => {
  const p = parseInt(page, 10) || 1;
  const l = parseInt(limit, 10) || 10;
  
  return {
    skip: (p - 1) * l,
    take: l,
  };
};

const paginateResponse = (data, total, page, limit) => {
  const p = parseInt(page, 10) || 1;
  const l = parseInt(limit, 10) || 10;
  
  return {
    data,
    meta: {
      total,
      page: p,
      limit: l,
      totalPages: Math.ceil(total / l)
    }
  };
};

module.exports = { paginate, paginateResponse };

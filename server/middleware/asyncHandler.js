const asyncHandler = (fn) => {
  return (...args) => {
    const next = args[2];
    return Promise.resolve(fn(...args)).catch((err) => {
      if (typeof next === 'function') return next(err);
      console.error('Middleware next is not a function', err);
      throw err;
    });
  };
};

module.exports = asyncHandler;

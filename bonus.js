var createCounter = function (init) {
  let currentInit = init;
  return {
    increment: function() {
      ++currentInit;
      return currentInit;
    },
    decrement: function() {
      --currentInit;
      return currentInit;
    },
    reset: function() {
      currentInit = init;
      return currentInit;
    }
  };
};
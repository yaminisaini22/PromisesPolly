import "./styles.css";

const STATE = {
  PENDING: "pending",
  FULFILLED: "fulfilled",
  REJECTED: "rejected",
};

class MyPromise {
  state = STATE.PENDING;
  value = null;

  thenCbs = [];
  catchCbs = [];

  constructor(executor) {
    try {
      executor(this.resolve.bind(this), this.reject.bind(this));
    } catch (error) {
      this.reject(error);
    }
  }

  then(cb) {
    if (this.state === STATE.FULFILLED) {
      cb(this.value);
    } else if (this.state === STATE.PENDING) {
      this.thenCbs.push(cb);
    }

    return this;
  }

  catch(cb) {
    if (this.state === STATE.REJECTED) {
      cb(this.value);
    } else if (this.state === STATE.PENDING) {
      this.catchCbs.push(cb);
    }

    return this;
  }

  resolve(value) {
    if (this.state !== STATE.PENDING) return;

    this.state = STATE.FULFILLED;
    this.value = value;

    this.thenCbs.forEach((cb) => cb(value));

    // Optional cleanup
    this.thenCbs = [];
    this.catchCbs = [];
  }

  reject(value) {
    if (this.state !== STATE.PENDING) return;

    this.state = STATE.REJECTED;
    this.value = value;

    this.catchCbs.forEach((cb) => cb(value));

    // Optional cleanup
    this.thenCbs = [];
    this.catchCbs = [];
  }
}
// -----------------------
// Examples
// -----------------------

const promise = new MyPromise((resolve, reject) => {
  setTimeout(() => {
    resolve({ name: "Yamini" });
  }, 2000);
});

promise
  .then((value) => {
    console.log("Step 1:", value);
    return value.name;
  })
  .catch((error) => {
    console.log("Error:", error);
  });

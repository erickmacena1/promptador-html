'use strict';

function createStorageError(name, message = name) {
  const error = new Error(message);
  error.name = name;
  return error;
}

class FakeStorage {
  constructor(entries = {}) {
    this.items = new Map(Object.entries(entries));
    this.readError = null;
    this.writeError = null;
    this.reads = 0;
    this.writes = 0;
  }

  getItem(key) {
    this.reads += 1;

    if (this.readError) {
      throw this.readError;
    }

    return this.items.has(key) ? this.items.get(key) : null;
  }

  setItem(key, value) {
    this.writes += 1;

    if (this.writeError) {
      throw this.writeError;
    }

    this.items.set(key, String(value));
  }

  removeItem(key) {
    this.items.delete(key);
  }

  clear() {
    this.items.clear();
  }

  failReads(name = 'SecurityError') {
    this.readError = createStorageError(name);
    return this;
  }

  failWrites(name = 'QuotaExceededError') {
    this.writeError = createStorageError(name);
    return this;
  }

  recover() {
    this.readError = null;
    this.writeError = null;
    return this;
  }
}

module.exports = {
  FakeStorage,
  createStorageError,
};

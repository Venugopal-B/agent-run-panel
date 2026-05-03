export class MockEventStream {
  constructor() {
    this.listeners = [];
    this.isRunning = false;
    this.currentTimeout = null;
  }

  addEventListener(event, callback) {
    if (event === 'message') {
      this.listeners.push(callback);
    }
  }

  removeEventListener(event, callback) {
    if (event === 'message') {
      this.listeners = this.listeners.filter(l => l !== callback);
    }
  }

  async start(fixture) {
    if (this.isRunning) {
      this.stop();
    }

    this.isRunning = true;

    for (let i = 0; i < fixture.length; i++) {
      if (!this.isRunning) break;

      const event = fixture[i];
      const delay = event.delay || 0;

      await new Promise(resolve => {
        this.currentTimeout = setTimeout(resolve, delay);
      });

      if (!this.isRunning) break;

      // Create a copy without the delay property
      const eventData = { ...event };
      delete eventData.delay;

      // Emit event to all listeners
      this.listeners.forEach(listener => {
        listener({ data: JSON.stringify(eventData) });
      });
    }
  }

  stop() {
    this.isRunning = false;
    if (this.currentTimeout) {
      clearTimeout(this.currentTimeout);
      this.currentTimeout = null;
    }
  }

  close() {
    this.stop();
    this.listeners = [];
  }
}

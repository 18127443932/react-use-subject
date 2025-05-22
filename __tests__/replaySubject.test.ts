import ReplaySubject from "../utils/replaySubject";

describe("ReplaySubject", () => {
  it("should emit initial value when created with create", () => {
    const subject = ReplaySubject.create("hello");
    let value = "";
    subject.subscribe((v) => (value = v));
    expect(value).toBe("hello");
  });

  it("should emit new values", () => {
    const subject = new ReplaySubject(1, 0);
    let value = 0;
    subject.subscribe((v) => (value = v));
    subject.next(42);
    expect(value).toBe(42);
  });

  it("getLast should return the latest value", () => {
    const subject = new ReplaySubject(1, 5);
    subject.next(10);
    expect(subject.getLast()).toBe(10);
  });
});

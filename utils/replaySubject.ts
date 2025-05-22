import { Subject, Subscription } from "rxjs";

export default class ReplaySubject<T> extends Subject<T> {
  /**
   * 历史数据
   */
  #cache: T[] = [];
  /**
   * 缓存大小
   */
  #cacheSize: number = 1;

  /**
   * 构造函数
   * @param cacheSize 缓存大小
   * @param initVal 初始数据
   */
  constructor(cacheSize: number = 1, initVal?: T) {
    super();
    this.#cacheSize = cacheSize;
    if (initVal) {
      this.next(initVal);
    }
  }

  /**
   * 创建一个 ReplaySubject 实例
   * @param v 初始数据
   * @returns ReplaySubject 实例
   */
  static create<V>(v: V): ReplaySubject<V> {
    return new ReplaySubject(1, v);
  }

  /**
   *
   * @param value 新数据
   * @returns
   */
  next(value: T): Subject<T> {
    this.#cache.push(value);
    // 如果cache数组的长度大于cacheSize，则删除第一个元素（LRU）
    if (this.#cache.length > this.#cacheSize) {
      this.#cache.shift();
    }
    super.next(value);
    return this;
  }

  /**
   * 重写 subscribe 方法，订阅时立即调用回调并传递当前值（如果有缓存），并打印当前值
   */
  override subscribe(callback: (value: T) => void): Subscription {
    if (this.#cache.length > 0) {
      callback(this.getLast());
    }
    return super.subscribe(callback);
  }

  /**
   * @deprecated
   * @param val
   * 建议使用显式的 next 替代
   */
  set value(val: T) {
    console.warn("set value is deprecated, please use next instead");
    this.next(val);
  }

  /**
   * 获取最新（最后）数据
   * @returns
   */
  getLast(): T {
    if (this.#cache.length === 0) {
      throw new Error("No data");
    }
    return this.#cache[this.#cache.length - 1] as T;
  }

  /**
   * 获取历史数据
   * @returns 历史数据
   */
  getHistory(): T[] {
    return [...this.#cache];
  }
}

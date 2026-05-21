
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model NotaFiscal
 * 
 */
export type NotaFiscal = $Result.DefaultSelection<Prisma.$NotaFiscalPayload>
/**
 * Model ItemNota
 * 
 */
export type ItemNota = $Result.DefaultSelection<Prisma.$ItemNotaPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const StatusNF: {
  PENDENTE: 'PENDENTE',
  CONFERINDO: 'CONFERINDO',
  CONCLUIDO: 'CONCLUIDO'
};

export type StatusNF = (typeof StatusNF)[keyof typeof StatusNF]

}

export type StatusNF = $Enums.StatusNF

export const StatusNF: typeof $Enums.StatusNF

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.notaFiscal`: Exposes CRUD operations for the **NotaFiscal** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NotaFiscals
    * const notaFiscals = await prisma.notaFiscal.findMany()
    * ```
    */
  get notaFiscal(): Prisma.NotaFiscalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.itemNota`: Exposes CRUD operations for the **ItemNota** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ItemNotas
    * const itemNotas = await prisma.itemNota.findMany()
    * ```
    */
  get itemNota(): Prisma.ItemNotaDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    NotaFiscal: 'NotaFiscal',
    ItemNota: 'ItemNota'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "notaFiscal" | "itemNota"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      NotaFiscal: {
        payload: Prisma.$NotaFiscalPayload<ExtArgs>
        fields: Prisma.NotaFiscalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NotaFiscalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NotaFiscalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload>
          }
          findFirst: {
            args: Prisma.NotaFiscalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NotaFiscalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload>
          }
          findMany: {
            args: Prisma.NotaFiscalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload>[]
          }
          create: {
            args: Prisma.NotaFiscalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload>
          }
          createMany: {
            args: Prisma.NotaFiscalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NotaFiscalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload>[]
          }
          delete: {
            args: Prisma.NotaFiscalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload>
          }
          update: {
            args: Prisma.NotaFiscalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload>
          }
          deleteMany: {
            args: Prisma.NotaFiscalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NotaFiscalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NotaFiscalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload>[]
          }
          upsert: {
            args: Prisma.NotaFiscalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaFiscalPayload>
          }
          aggregate: {
            args: Prisma.NotaFiscalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNotaFiscal>
          }
          groupBy: {
            args: Prisma.NotaFiscalGroupByArgs<ExtArgs>
            result: $Utils.Optional<NotaFiscalGroupByOutputType>[]
          }
          count: {
            args: Prisma.NotaFiscalCountArgs<ExtArgs>
            result: $Utils.Optional<NotaFiscalCountAggregateOutputType> | number
          }
        }
      }
      ItemNota: {
        payload: Prisma.$ItemNotaPayload<ExtArgs>
        fields: Prisma.ItemNotaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ItemNotaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ItemNotaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload>
          }
          findFirst: {
            args: Prisma.ItemNotaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ItemNotaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload>
          }
          findMany: {
            args: Prisma.ItemNotaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload>[]
          }
          create: {
            args: Prisma.ItemNotaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload>
          }
          createMany: {
            args: Prisma.ItemNotaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ItemNotaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload>[]
          }
          delete: {
            args: Prisma.ItemNotaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload>
          }
          update: {
            args: Prisma.ItemNotaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload>
          }
          deleteMany: {
            args: Prisma.ItemNotaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ItemNotaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ItemNotaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload>[]
          }
          upsert: {
            args: Prisma.ItemNotaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemNotaPayload>
          }
          aggregate: {
            args: Prisma.ItemNotaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateItemNota>
          }
          groupBy: {
            args: Prisma.ItemNotaGroupByArgs<ExtArgs>
            result: $Utils.Optional<ItemNotaGroupByOutputType>[]
          }
          count: {
            args: Prisma.ItemNotaCountArgs<ExtArgs>
            result: $Utils.Optional<ItemNotaCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    notaFiscal?: NotaFiscalOmit
    itemNota?: ItemNotaOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    notas: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    notas?: boolean | UserCountOutputTypeCountNotasArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountNotasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotaFiscalWhereInput
  }


  /**
   * Count Type NotaFiscalCountOutputType
   */

  export type NotaFiscalCountOutputType = {
    itens: number
  }

  export type NotaFiscalCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    itens?: boolean | NotaFiscalCountOutputTypeCountItensArgs
  }

  // Custom InputTypes
  /**
   * NotaFiscalCountOutputType without action
   */
  export type NotaFiscalCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscalCountOutputType
     */
    select?: NotaFiscalCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * NotaFiscalCountOutputType without action
   */
  export type NotaFiscalCountOutputTypeCountItensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItemNotaWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    email: string | null
    password: string | null
    name: string | null
    company: string | null
    erpType: string | null
    themeColor: string | null
    blingAccessToken: string | null
    blingRefreshToken: string | null
    blingTokenExpires: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    email: string | null
    password: string | null
    name: string | null
    company: string | null
    erpType: string | null
    themeColor: string | null
    blingAccessToken: string | null
    blingRefreshToken: string | null
    blingTokenExpires: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    name: number
    company: number
    erpType: number
    themeColor: number
    blingAccessToken: number
    blingRefreshToken: number
    blingTokenExpires: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    company?: true
    erpType?: true
    themeColor?: true
    blingAccessToken?: true
    blingRefreshToken?: true
    blingTokenExpires?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    company?: true
    erpType?: true
    themeColor?: true
    blingAccessToken?: true
    blingRefreshToken?: true
    blingTokenExpires?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    company?: true
    erpType?: true
    themeColor?: true
    blingAccessToken?: true
    blingRefreshToken?: true
    blingTokenExpires?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    email: string
    password: string
    name: string
    company: string
    erpType: string
    themeColor: string
    blingAccessToken: string | null
    blingRefreshToken: string | null
    blingTokenExpires: Date | null
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    company?: boolean
    erpType?: boolean
    themeColor?: boolean
    blingAccessToken?: boolean
    blingRefreshToken?: boolean
    blingTokenExpires?: boolean
    notas?: boolean | User$notasArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    company?: boolean
    erpType?: boolean
    themeColor?: boolean
    blingAccessToken?: boolean
    blingRefreshToken?: boolean
    blingTokenExpires?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    company?: boolean
    erpType?: boolean
    themeColor?: boolean
    blingAccessToken?: boolean
    blingRefreshToken?: boolean
    blingTokenExpires?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    company?: boolean
    erpType?: boolean
    themeColor?: boolean
    blingAccessToken?: boolean
    blingRefreshToken?: boolean
    blingTokenExpires?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "name" | "company" | "erpType" | "themeColor" | "blingAccessToken" | "blingRefreshToken" | "blingTokenExpires", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    notas?: boolean | User$notasArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      notas: Prisma.$NotaFiscalPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      password: string
      name: string
      company: string
      erpType: string
      themeColor: string
      blingAccessToken: string | null
      blingRefreshToken: string | null
      blingTokenExpires: Date | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    notas<T extends User$notasArgs<ExtArgs> = {}>(args?: Subset<T, User$notasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly company: FieldRef<"User", 'String'>
    readonly erpType: FieldRef<"User", 'String'>
    readonly themeColor: FieldRef<"User", 'String'>
    readonly blingAccessToken: FieldRef<"User", 'String'>
    readonly blingRefreshToken: FieldRef<"User", 'String'>
    readonly blingTokenExpires: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.notas
   */
  export type User$notasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    where?: NotaFiscalWhereInput
    orderBy?: NotaFiscalOrderByWithRelationInput | NotaFiscalOrderByWithRelationInput[]
    cursor?: NotaFiscalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotaFiscalScalarFieldEnum | NotaFiscalScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model NotaFiscal
   */

  export type AggregateNotaFiscal = {
    _count: NotaFiscalCountAggregateOutputType | null
    _avg: NotaFiscalAvgAggregateOutputType | null
    _sum: NotaFiscalSumAggregateOutputType | null
    _min: NotaFiscalMinAggregateOutputType | null
    _max: NotaFiscalMaxAggregateOutputType | null
  }

  export type NotaFiscalAvgAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type NotaFiscalSumAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type NotaFiscalMinAggregateOutputType = {
    id: number | null
    numero: string | null
    fornecedor: string | null
    transportadora: string | null
    data_emissao: Date | null
    status: $Enums.StatusNF | null
    userId: number | null
  }

  export type NotaFiscalMaxAggregateOutputType = {
    id: number | null
    numero: string | null
    fornecedor: string | null
    transportadora: string | null
    data_emissao: Date | null
    status: $Enums.StatusNF | null
    userId: number | null
  }

  export type NotaFiscalCountAggregateOutputType = {
    id: number
    numero: number
    fornecedor: number
    transportadora: number
    data_emissao: number
    status: number
    userId: number
    _all: number
  }


  export type NotaFiscalAvgAggregateInputType = {
    id?: true
    userId?: true
  }

  export type NotaFiscalSumAggregateInputType = {
    id?: true
    userId?: true
  }

  export type NotaFiscalMinAggregateInputType = {
    id?: true
    numero?: true
    fornecedor?: true
    transportadora?: true
    data_emissao?: true
    status?: true
    userId?: true
  }

  export type NotaFiscalMaxAggregateInputType = {
    id?: true
    numero?: true
    fornecedor?: true
    transportadora?: true
    data_emissao?: true
    status?: true
    userId?: true
  }

  export type NotaFiscalCountAggregateInputType = {
    id?: true
    numero?: true
    fornecedor?: true
    transportadora?: true
    data_emissao?: true
    status?: true
    userId?: true
    _all?: true
  }

  export type NotaFiscalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NotaFiscal to aggregate.
     */
    where?: NotaFiscalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotaFiscals to fetch.
     */
    orderBy?: NotaFiscalOrderByWithRelationInput | NotaFiscalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NotaFiscalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotaFiscals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotaFiscals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NotaFiscals
    **/
    _count?: true | NotaFiscalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NotaFiscalAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NotaFiscalSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NotaFiscalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NotaFiscalMaxAggregateInputType
  }

  export type GetNotaFiscalAggregateType<T extends NotaFiscalAggregateArgs> = {
        [P in keyof T & keyof AggregateNotaFiscal]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNotaFiscal[P]>
      : GetScalarType<T[P], AggregateNotaFiscal[P]>
  }




  export type NotaFiscalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotaFiscalWhereInput
    orderBy?: NotaFiscalOrderByWithAggregationInput | NotaFiscalOrderByWithAggregationInput[]
    by: NotaFiscalScalarFieldEnum[] | NotaFiscalScalarFieldEnum
    having?: NotaFiscalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NotaFiscalCountAggregateInputType | true
    _avg?: NotaFiscalAvgAggregateInputType
    _sum?: NotaFiscalSumAggregateInputType
    _min?: NotaFiscalMinAggregateInputType
    _max?: NotaFiscalMaxAggregateInputType
  }

  export type NotaFiscalGroupByOutputType = {
    id: number
    numero: string
    fornecedor: string
    transportadora: string
    data_emissao: Date
    status: $Enums.StatusNF
    userId: number
    _count: NotaFiscalCountAggregateOutputType | null
    _avg: NotaFiscalAvgAggregateOutputType | null
    _sum: NotaFiscalSumAggregateOutputType | null
    _min: NotaFiscalMinAggregateOutputType | null
    _max: NotaFiscalMaxAggregateOutputType | null
  }

  type GetNotaFiscalGroupByPayload<T extends NotaFiscalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NotaFiscalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NotaFiscalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NotaFiscalGroupByOutputType[P]>
            : GetScalarType<T[P], NotaFiscalGroupByOutputType[P]>
        }
      >
    >


  export type NotaFiscalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    numero?: boolean
    fornecedor?: boolean
    transportadora?: boolean
    data_emissao?: boolean
    status?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    itens?: boolean | NotaFiscal$itensArgs<ExtArgs>
    _count?: boolean | NotaFiscalCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["notaFiscal"]>

  export type NotaFiscalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    numero?: boolean
    fornecedor?: boolean
    transportadora?: boolean
    data_emissao?: boolean
    status?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["notaFiscal"]>

  export type NotaFiscalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    numero?: boolean
    fornecedor?: boolean
    transportadora?: boolean
    data_emissao?: boolean
    status?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["notaFiscal"]>

  export type NotaFiscalSelectScalar = {
    id?: boolean
    numero?: boolean
    fornecedor?: boolean
    transportadora?: boolean
    data_emissao?: boolean
    status?: boolean
    userId?: boolean
  }

  export type NotaFiscalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "numero" | "fornecedor" | "transportadora" | "data_emissao" | "status" | "userId", ExtArgs["result"]["notaFiscal"]>
  export type NotaFiscalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    itens?: boolean | NotaFiscal$itensArgs<ExtArgs>
    _count?: boolean | NotaFiscalCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type NotaFiscalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type NotaFiscalIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $NotaFiscalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NotaFiscal"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      itens: Prisma.$ItemNotaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      numero: string
      fornecedor: string
      transportadora: string
      data_emissao: Date
      status: $Enums.StatusNF
      userId: number
    }, ExtArgs["result"]["notaFiscal"]>
    composites: {}
  }

  type NotaFiscalGetPayload<S extends boolean | null | undefined | NotaFiscalDefaultArgs> = $Result.GetResult<Prisma.$NotaFiscalPayload, S>

  type NotaFiscalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NotaFiscalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NotaFiscalCountAggregateInputType | true
    }

  export interface NotaFiscalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NotaFiscal'], meta: { name: 'NotaFiscal' } }
    /**
     * Find zero or one NotaFiscal that matches the filter.
     * @param {NotaFiscalFindUniqueArgs} args - Arguments to find a NotaFiscal
     * @example
     * // Get one NotaFiscal
     * const notaFiscal = await prisma.notaFiscal.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NotaFiscalFindUniqueArgs>(args: SelectSubset<T, NotaFiscalFindUniqueArgs<ExtArgs>>): Prisma__NotaFiscalClient<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NotaFiscal that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NotaFiscalFindUniqueOrThrowArgs} args - Arguments to find a NotaFiscal
     * @example
     * // Get one NotaFiscal
     * const notaFiscal = await prisma.notaFiscal.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NotaFiscalFindUniqueOrThrowArgs>(args: SelectSubset<T, NotaFiscalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NotaFiscalClient<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NotaFiscal that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFiscalFindFirstArgs} args - Arguments to find a NotaFiscal
     * @example
     * // Get one NotaFiscal
     * const notaFiscal = await prisma.notaFiscal.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NotaFiscalFindFirstArgs>(args?: SelectSubset<T, NotaFiscalFindFirstArgs<ExtArgs>>): Prisma__NotaFiscalClient<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NotaFiscal that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFiscalFindFirstOrThrowArgs} args - Arguments to find a NotaFiscal
     * @example
     * // Get one NotaFiscal
     * const notaFiscal = await prisma.notaFiscal.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NotaFiscalFindFirstOrThrowArgs>(args?: SelectSubset<T, NotaFiscalFindFirstOrThrowArgs<ExtArgs>>): Prisma__NotaFiscalClient<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NotaFiscals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFiscalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NotaFiscals
     * const notaFiscals = await prisma.notaFiscal.findMany()
     * 
     * // Get first 10 NotaFiscals
     * const notaFiscals = await prisma.notaFiscal.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const notaFiscalWithIdOnly = await prisma.notaFiscal.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NotaFiscalFindManyArgs>(args?: SelectSubset<T, NotaFiscalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NotaFiscal.
     * @param {NotaFiscalCreateArgs} args - Arguments to create a NotaFiscal.
     * @example
     * // Create one NotaFiscal
     * const NotaFiscal = await prisma.notaFiscal.create({
     *   data: {
     *     // ... data to create a NotaFiscal
     *   }
     * })
     * 
     */
    create<T extends NotaFiscalCreateArgs>(args: SelectSubset<T, NotaFiscalCreateArgs<ExtArgs>>): Prisma__NotaFiscalClient<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NotaFiscals.
     * @param {NotaFiscalCreateManyArgs} args - Arguments to create many NotaFiscals.
     * @example
     * // Create many NotaFiscals
     * const notaFiscal = await prisma.notaFiscal.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NotaFiscalCreateManyArgs>(args?: SelectSubset<T, NotaFiscalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many NotaFiscals and returns the data saved in the database.
     * @param {NotaFiscalCreateManyAndReturnArgs} args - Arguments to create many NotaFiscals.
     * @example
     * // Create many NotaFiscals
     * const notaFiscal = await prisma.notaFiscal.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many NotaFiscals and only return the `id`
     * const notaFiscalWithIdOnly = await prisma.notaFiscal.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NotaFiscalCreateManyAndReturnArgs>(args?: SelectSubset<T, NotaFiscalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a NotaFiscal.
     * @param {NotaFiscalDeleteArgs} args - Arguments to delete one NotaFiscal.
     * @example
     * // Delete one NotaFiscal
     * const NotaFiscal = await prisma.notaFiscal.delete({
     *   where: {
     *     // ... filter to delete one NotaFiscal
     *   }
     * })
     * 
     */
    delete<T extends NotaFiscalDeleteArgs>(args: SelectSubset<T, NotaFiscalDeleteArgs<ExtArgs>>): Prisma__NotaFiscalClient<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NotaFiscal.
     * @param {NotaFiscalUpdateArgs} args - Arguments to update one NotaFiscal.
     * @example
     * // Update one NotaFiscal
     * const notaFiscal = await prisma.notaFiscal.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NotaFiscalUpdateArgs>(args: SelectSubset<T, NotaFiscalUpdateArgs<ExtArgs>>): Prisma__NotaFiscalClient<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NotaFiscals.
     * @param {NotaFiscalDeleteManyArgs} args - Arguments to filter NotaFiscals to delete.
     * @example
     * // Delete a few NotaFiscals
     * const { count } = await prisma.notaFiscal.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NotaFiscalDeleteManyArgs>(args?: SelectSubset<T, NotaFiscalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NotaFiscals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFiscalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NotaFiscals
     * const notaFiscal = await prisma.notaFiscal.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NotaFiscalUpdateManyArgs>(args: SelectSubset<T, NotaFiscalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NotaFiscals and returns the data updated in the database.
     * @param {NotaFiscalUpdateManyAndReturnArgs} args - Arguments to update many NotaFiscals.
     * @example
     * // Update many NotaFiscals
     * const notaFiscal = await prisma.notaFiscal.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more NotaFiscals and only return the `id`
     * const notaFiscalWithIdOnly = await prisma.notaFiscal.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends NotaFiscalUpdateManyAndReturnArgs>(args: SelectSubset<T, NotaFiscalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one NotaFiscal.
     * @param {NotaFiscalUpsertArgs} args - Arguments to update or create a NotaFiscal.
     * @example
     * // Update or create a NotaFiscal
     * const notaFiscal = await prisma.notaFiscal.upsert({
     *   create: {
     *     // ... data to create a NotaFiscal
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NotaFiscal we want to update
     *   }
     * })
     */
    upsert<T extends NotaFiscalUpsertArgs>(args: SelectSubset<T, NotaFiscalUpsertArgs<ExtArgs>>): Prisma__NotaFiscalClient<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NotaFiscals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFiscalCountArgs} args - Arguments to filter NotaFiscals to count.
     * @example
     * // Count the number of NotaFiscals
     * const count = await prisma.notaFiscal.count({
     *   where: {
     *     // ... the filter for the NotaFiscals we want to count
     *   }
     * })
    **/
    count<T extends NotaFiscalCountArgs>(
      args?: Subset<T, NotaFiscalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NotaFiscalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NotaFiscal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFiscalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NotaFiscalAggregateArgs>(args: Subset<T, NotaFiscalAggregateArgs>): Prisma.PrismaPromise<GetNotaFiscalAggregateType<T>>

    /**
     * Group by NotaFiscal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFiscalGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NotaFiscalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NotaFiscalGroupByArgs['orderBy'] }
        : { orderBy?: NotaFiscalGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NotaFiscalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotaFiscalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NotaFiscal model
   */
  readonly fields: NotaFiscalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NotaFiscal.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NotaFiscalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    itens<T extends NotaFiscal$itensArgs<ExtArgs> = {}>(args?: Subset<T, NotaFiscal$itensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the NotaFiscal model
   */
  interface NotaFiscalFieldRefs {
    readonly id: FieldRef<"NotaFiscal", 'Int'>
    readonly numero: FieldRef<"NotaFiscal", 'String'>
    readonly fornecedor: FieldRef<"NotaFiscal", 'String'>
    readonly transportadora: FieldRef<"NotaFiscal", 'String'>
    readonly data_emissao: FieldRef<"NotaFiscal", 'DateTime'>
    readonly status: FieldRef<"NotaFiscal", 'StatusNF'>
    readonly userId: FieldRef<"NotaFiscal", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * NotaFiscal findUnique
   */
  export type NotaFiscalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    /**
     * Filter, which NotaFiscal to fetch.
     */
    where: NotaFiscalWhereUniqueInput
  }

  /**
   * NotaFiscal findUniqueOrThrow
   */
  export type NotaFiscalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    /**
     * Filter, which NotaFiscal to fetch.
     */
    where: NotaFiscalWhereUniqueInput
  }

  /**
   * NotaFiscal findFirst
   */
  export type NotaFiscalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    /**
     * Filter, which NotaFiscal to fetch.
     */
    where?: NotaFiscalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotaFiscals to fetch.
     */
    orderBy?: NotaFiscalOrderByWithRelationInput | NotaFiscalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NotaFiscals.
     */
    cursor?: NotaFiscalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotaFiscals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotaFiscals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NotaFiscals.
     */
    distinct?: NotaFiscalScalarFieldEnum | NotaFiscalScalarFieldEnum[]
  }

  /**
   * NotaFiscal findFirstOrThrow
   */
  export type NotaFiscalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    /**
     * Filter, which NotaFiscal to fetch.
     */
    where?: NotaFiscalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotaFiscals to fetch.
     */
    orderBy?: NotaFiscalOrderByWithRelationInput | NotaFiscalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NotaFiscals.
     */
    cursor?: NotaFiscalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotaFiscals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotaFiscals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NotaFiscals.
     */
    distinct?: NotaFiscalScalarFieldEnum | NotaFiscalScalarFieldEnum[]
  }

  /**
   * NotaFiscal findMany
   */
  export type NotaFiscalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    /**
     * Filter, which NotaFiscals to fetch.
     */
    where?: NotaFiscalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotaFiscals to fetch.
     */
    orderBy?: NotaFiscalOrderByWithRelationInput | NotaFiscalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NotaFiscals.
     */
    cursor?: NotaFiscalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotaFiscals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotaFiscals.
     */
    skip?: number
    distinct?: NotaFiscalScalarFieldEnum | NotaFiscalScalarFieldEnum[]
  }

  /**
   * NotaFiscal create
   */
  export type NotaFiscalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    /**
     * The data needed to create a NotaFiscal.
     */
    data: XOR<NotaFiscalCreateInput, NotaFiscalUncheckedCreateInput>
  }

  /**
   * NotaFiscal createMany
   */
  export type NotaFiscalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NotaFiscals.
     */
    data: NotaFiscalCreateManyInput | NotaFiscalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NotaFiscal createManyAndReturn
   */
  export type NotaFiscalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * The data used to create many NotaFiscals.
     */
    data: NotaFiscalCreateManyInput | NotaFiscalCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * NotaFiscal update
   */
  export type NotaFiscalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    /**
     * The data needed to update a NotaFiscal.
     */
    data: XOR<NotaFiscalUpdateInput, NotaFiscalUncheckedUpdateInput>
    /**
     * Choose, which NotaFiscal to update.
     */
    where: NotaFiscalWhereUniqueInput
  }

  /**
   * NotaFiscal updateMany
   */
  export type NotaFiscalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NotaFiscals.
     */
    data: XOR<NotaFiscalUpdateManyMutationInput, NotaFiscalUncheckedUpdateManyInput>
    /**
     * Filter which NotaFiscals to update
     */
    where?: NotaFiscalWhereInput
    /**
     * Limit how many NotaFiscals to update.
     */
    limit?: number
  }

  /**
   * NotaFiscal updateManyAndReturn
   */
  export type NotaFiscalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * The data used to update NotaFiscals.
     */
    data: XOR<NotaFiscalUpdateManyMutationInput, NotaFiscalUncheckedUpdateManyInput>
    /**
     * Filter which NotaFiscals to update
     */
    where?: NotaFiscalWhereInput
    /**
     * Limit how many NotaFiscals to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * NotaFiscal upsert
   */
  export type NotaFiscalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    /**
     * The filter to search for the NotaFiscal to update in case it exists.
     */
    where: NotaFiscalWhereUniqueInput
    /**
     * In case the NotaFiscal found by the `where` argument doesn't exist, create a new NotaFiscal with this data.
     */
    create: XOR<NotaFiscalCreateInput, NotaFiscalUncheckedCreateInput>
    /**
     * In case the NotaFiscal was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NotaFiscalUpdateInput, NotaFiscalUncheckedUpdateInput>
  }

  /**
   * NotaFiscal delete
   */
  export type NotaFiscalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
    /**
     * Filter which NotaFiscal to delete.
     */
    where: NotaFiscalWhereUniqueInput
  }

  /**
   * NotaFiscal deleteMany
   */
  export type NotaFiscalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NotaFiscals to delete
     */
    where?: NotaFiscalWhereInput
    /**
     * Limit how many NotaFiscals to delete.
     */
    limit?: number
  }

  /**
   * NotaFiscal.itens
   */
  export type NotaFiscal$itensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    where?: ItemNotaWhereInput
    orderBy?: ItemNotaOrderByWithRelationInput | ItemNotaOrderByWithRelationInput[]
    cursor?: ItemNotaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ItemNotaScalarFieldEnum | ItemNotaScalarFieldEnum[]
  }

  /**
   * NotaFiscal without action
   */
  export type NotaFiscalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotaFiscal
     */
    select?: NotaFiscalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotaFiscal
     */
    omit?: NotaFiscalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaFiscalInclude<ExtArgs> | null
  }


  /**
   * Model ItemNota
   */

  export type AggregateItemNota = {
    _count: ItemNotaCountAggregateOutputType | null
    _avg: ItemNotaAvgAggregateOutputType | null
    _sum: ItemNotaSumAggregateOutputType | null
    _min: ItemNotaMinAggregateOutputType | null
    _max: ItemNotaMaxAggregateOutputType | null
  }

  export type ItemNotaAvgAggregateOutputType = {
    id: number | null
    qtd_esperada: number | null
    qtd_conferida: number | null
    notaId: number | null
  }

  export type ItemNotaSumAggregateOutputType = {
    id: number | null
    qtd_esperada: number | null
    qtd_conferida: number | null
    notaId: number | null
  }

  export type ItemNotaMinAggregateOutputType = {
    id: number | null
    ean: string | null
    nome: string | null
    qtd_esperada: number | null
    qtd_conferida: number | null
    notaId: number | null
  }

  export type ItemNotaMaxAggregateOutputType = {
    id: number | null
    ean: string | null
    nome: string | null
    qtd_esperada: number | null
    qtd_conferida: number | null
    notaId: number | null
  }

  export type ItemNotaCountAggregateOutputType = {
    id: number
    ean: number
    nome: number
    qtd_esperada: number
    qtd_conferida: number
    notaId: number
    _all: number
  }


  export type ItemNotaAvgAggregateInputType = {
    id?: true
    qtd_esperada?: true
    qtd_conferida?: true
    notaId?: true
  }

  export type ItemNotaSumAggregateInputType = {
    id?: true
    qtd_esperada?: true
    qtd_conferida?: true
    notaId?: true
  }

  export type ItemNotaMinAggregateInputType = {
    id?: true
    ean?: true
    nome?: true
    qtd_esperada?: true
    qtd_conferida?: true
    notaId?: true
  }

  export type ItemNotaMaxAggregateInputType = {
    id?: true
    ean?: true
    nome?: true
    qtd_esperada?: true
    qtd_conferida?: true
    notaId?: true
  }

  export type ItemNotaCountAggregateInputType = {
    id?: true
    ean?: true
    nome?: true
    qtd_esperada?: true
    qtd_conferida?: true
    notaId?: true
    _all?: true
  }

  export type ItemNotaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ItemNota to aggregate.
     */
    where?: ItemNotaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItemNotas to fetch.
     */
    orderBy?: ItemNotaOrderByWithRelationInput | ItemNotaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ItemNotaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItemNotas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItemNotas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ItemNotas
    **/
    _count?: true | ItemNotaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ItemNotaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ItemNotaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ItemNotaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ItemNotaMaxAggregateInputType
  }

  export type GetItemNotaAggregateType<T extends ItemNotaAggregateArgs> = {
        [P in keyof T & keyof AggregateItemNota]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateItemNota[P]>
      : GetScalarType<T[P], AggregateItemNota[P]>
  }




  export type ItemNotaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItemNotaWhereInput
    orderBy?: ItemNotaOrderByWithAggregationInput | ItemNotaOrderByWithAggregationInput[]
    by: ItemNotaScalarFieldEnum[] | ItemNotaScalarFieldEnum
    having?: ItemNotaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ItemNotaCountAggregateInputType | true
    _avg?: ItemNotaAvgAggregateInputType
    _sum?: ItemNotaSumAggregateInputType
    _min?: ItemNotaMinAggregateInputType
    _max?: ItemNotaMaxAggregateInputType
  }

  export type ItemNotaGroupByOutputType = {
    id: number
    ean: string
    nome: string
    qtd_esperada: number
    qtd_conferida: number
    notaId: number
    _count: ItemNotaCountAggregateOutputType | null
    _avg: ItemNotaAvgAggregateOutputType | null
    _sum: ItemNotaSumAggregateOutputType | null
    _min: ItemNotaMinAggregateOutputType | null
    _max: ItemNotaMaxAggregateOutputType | null
  }

  type GetItemNotaGroupByPayload<T extends ItemNotaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ItemNotaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ItemNotaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ItemNotaGroupByOutputType[P]>
            : GetScalarType<T[P], ItemNotaGroupByOutputType[P]>
        }
      >
    >


  export type ItemNotaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ean?: boolean
    nome?: boolean
    qtd_esperada?: boolean
    qtd_conferida?: boolean
    notaId?: boolean
    nota?: boolean | NotaFiscalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["itemNota"]>

  export type ItemNotaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ean?: boolean
    nome?: boolean
    qtd_esperada?: boolean
    qtd_conferida?: boolean
    notaId?: boolean
    nota?: boolean | NotaFiscalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["itemNota"]>

  export type ItemNotaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ean?: boolean
    nome?: boolean
    qtd_esperada?: boolean
    qtd_conferida?: boolean
    notaId?: boolean
    nota?: boolean | NotaFiscalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["itemNota"]>

  export type ItemNotaSelectScalar = {
    id?: boolean
    ean?: boolean
    nome?: boolean
    qtd_esperada?: boolean
    qtd_conferida?: boolean
    notaId?: boolean
  }

  export type ItemNotaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "ean" | "nome" | "qtd_esperada" | "qtd_conferida" | "notaId", ExtArgs["result"]["itemNota"]>
  export type ItemNotaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    nota?: boolean | NotaFiscalDefaultArgs<ExtArgs>
  }
  export type ItemNotaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    nota?: boolean | NotaFiscalDefaultArgs<ExtArgs>
  }
  export type ItemNotaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    nota?: boolean | NotaFiscalDefaultArgs<ExtArgs>
  }

  export type $ItemNotaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ItemNota"
    objects: {
      nota: Prisma.$NotaFiscalPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      ean: string
      nome: string
      qtd_esperada: number
      qtd_conferida: number
      notaId: number
    }, ExtArgs["result"]["itemNota"]>
    composites: {}
  }

  type ItemNotaGetPayload<S extends boolean | null | undefined | ItemNotaDefaultArgs> = $Result.GetResult<Prisma.$ItemNotaPayload, S>

  type ItemNotaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ItemNotaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ItemNotaCountAggregateInputType | true
    }

  export interface ItemNotaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ItemNota'], meta: { name: 'ItemNota' } }
    /**
     * Find zero or one ItemNota that matches the filter.
     * @param {ItemNotaFindUniqueArgs} args - Arguments to find a ItemNota
     * @example
     * // Get one ItemNota
     * const itemNota = await prisma.itemNota.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ItemNotaFindUniqueArgs>(args: SelectSubset<T, ItemNotaFindUniqueArgs<ExtArgs>>): Prisma__ItemNotaClient<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ItemNota that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ItemNotaFindUniqueOrThrowArgs} args - Arguments to find a ItemNota
     * @example
     * // Get one ItemNota
     * const itemNota = await prisma.itemNota.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ItemNotaFindUniqueOrThrowArgs>(args: SelectSubset<T, ItemNotaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ItemNotaClient<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ItemNota that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemNotaFindFirstArgs} args - Arguments to find a ItemNota
     * @example
     * // Get one ItemNota
     * const itemNota = await prisma.itemNota.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ItemNotaFindFirstArgs>(args?: SelectSubset<T, ItemNotaFindFirstArgs<ExtArgs>>): Prisma__ItemNotaClient<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ItemNota that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemNotaFindFirstOrThrowArgs} args - Arguments to find a ItemNota
     * @example
     * // Get one ItemNota
     * const itemNota = await prisma.itemNota.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ItemNotaFindFirstOrThrowArgs>(args?: SelectSubset<T, ItemNotaFindFirstOrThrowArgs<ExtArgs>>): Prisma__ItemNotaClient<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ItemNotas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemNotaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ItemNotas
     * const itemNotas = await prisma.itemNota.findMany()
     * 
     * // Get first 10 ItemNotas
     * const itemNotas = await prisma.itemNota.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const itemNotaWithIdOnly = await prisma.itemNota.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ItemNotaFindManyArgs>(args?: SelectSubset<T, ItemNotaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ItemNota.
     * @param {ItemNotaCreateArgs} args - Arguments to create a ItemNota.
     * @example
     * // Create one ItemNota
     * const ItemNota = await prisma.itemNota.create({
     *   data: {
     *     // ... data to create a ItemNota
     *   }
     * })
     * 
     */
    create<T extends ItemNotaCreateArgs>(args: SelectSubset<T, ItemNotaCreateArgs<ExtArgs>>): Prisma__ItemNotaClient<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ItemNotas.
     * @param {ItemNotaCreateManyArgs} args - Arguments to create many ItemNotas.
     * @example
     * // Create many ItemNotas
     * const itemNota = await prisma.itemNota.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ItemNotaCreateManyArgs>(args?: SelectSubset<T, ItemNotaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ItemNotas and returns the data saved in the database.
     * @param {ItemNotaCreateManyAndReturnArgs} args - Arguments to create many ItemNotas.
     * @example
     * // Create many ItemNotas
     * const itemNota = await prisma.itemNota.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ItemNotas and only return the `id`
     * const itemNotaWithIdOnly = await prisma.itemNota.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ItemNotaCreateManyAndReturnArgs>(args?: SelectSubset<T, ItemNotaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ItemNota.
     * @param {ItemNotaDeleteArgs} args - Arguments to delete one ItemNota.
     * @example
     * // Delete one ItemNota
     * const ItemNota = await prisma.itemNota.delete({
     *   where: {
     *     // ... filter to delete one ItemNota
     *   }
     * })
     * 
     */
    delete<T extends ItemNotaDeleteArgs>(args: SelectSubset<T, ItemNotaDeleteArgs<ExtArgs>>): Prisma__ItemNotaClient<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ItemNota.
     * @param {ItemNotaUpdateArgs} args - Arguments to update one ItemNota.
     * @example
     * // Update one ItemNota
     * const itemNota = await prisma.itemNota.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ItemNotaUpdateArgs>(args: SelectSubset<T, ItemNotaUpdateArgs<ExtArgs>>): Prisma__ItemNotaClient<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ItemNotas.
     * @param {ItemNotaDeleteManyArgs} args - Arguments to filter ItemNotas to delete.
     * @example
     * // Delete a few ItemNotas
     * const { count } = await prisma.itemNota.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ItemNotaDeleteManyArgs>(args?: SelectSubset<T, ItemNotaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ItemNotas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemNotaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ItemNotas
     * const itemNota = await prisma.itemNota.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ItemNotaUpdateManyArgs>(args: SelectSubset<T, ItemNotaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ItemNotas and returns the data updated in the database.
     * @param {ItemNotaUpdateManyAndReturnArgs} args - Arguments to update many ItemNotas.
     * @example
     * // Update many ItemNotas
     * const itemNota = await prisma.itemNota.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ItemNotas and only return the `id`
     * const itemNotaWithIdOnly = await prisma.itemNota.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ItemNotaUpdateManyAndReturnArgs>(args: SelectSubset<T, ItemNotaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ItemNota.
     * @param {ItemNotaUpsertArgs} args - Arguments to update or create a ItemNota.
     * @example
     * // Update or create a ItemNota
     * const itemNota = await prisma.itemNota.upsert({
     *   create: {
     *     // ... data to create a ItemNota
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ItemNota we want to update
     *   }
     * })
     */
    upsert<T extends ItemNotaUpsertArgs>(args: SelectSubset<T, ItemNotaUpsertArgs<ExtArgs>>): Prisma__ItemNotaClient<$Result.GetResult<Prisma.$ItemNotaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ItemNotas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemNotaCountArgs} args - Arguments to filter ItemNotas to count.
     * @example
     * // Count the number of ItemNotas
     * const count = await prisma.itemNota.count({
     *   where: {
     *     // ... the filter for the ItemNotas we want to count
     *   }
     * })
    **/
    count<T extends ItemNotaCountArgs>(
      args?: Subset<T, ItemNotaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ItemNotaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ItemNota.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemNotaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ItemNotaAggregateArgs>(args: Subset<T, ItemNotaAggregateArgs>): Prisma.PrismaPromise<GetItemNotaAggregateType<T>>

    /**
     * Group by ItemNota.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemNotaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ItemNotaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ItemNotaGroupByArgs['orderBy'] }
        : { orderBy?: ItemNotaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ItemNotaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetItemNotaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ItemNota model
   */
  readonly fields: ItemNotaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ItemNota.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ItemNotaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    nota<T extends NotaFiscalDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NotaFiscalDefaultArgs<ExtArgs>>): Prisma__NotaFiscalClient<$Result.GetResult<Prisma.$NotaFiscalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ItemNota model
   */
  interface ItemNotaFieldRefs {
    readonly id: FieldRef<"ItemNota", 'Int'>
    readonly ean: FieldRef<"ItemNota", 'String'>
    readonly nome: FieldRef<"ItemNota", 'String'>
    readonly qtd_esperada: FieldRef<"ItemNota", 'Int'>
    readonly qtd_conferida: FieldRef<"ItemNota", 'Int'>
    readonly notaId: FieldRef<"ItemNota", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ItemNota findUnique
   */
  export type ItemNotaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    /**
     * Filter, which ItemNota to fetch.
     */
    where: ItemNotaWhereUniqueInput
  }

  /**
   * ItemNota findUniqueOrThrow
   */
  export type ItemNotaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    /**
     * Filter, which ItemNota to fetch.
     */
    where: ItemNotaWhereUniqueInput
  }

  /**
   * ItemNota findFirst
   */
  export type ItemNotaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    /**
     * Filter, which ItemNota to fetch.
     */
    where?: ItemNotaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItemNotas to fetch.
     */
    orderBy?: ItemNotaOrderByWithRelationInput | ItemNotaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ItemNotas.
     */
    cursor?: ItemNotaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItemNotas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItemNotas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ItemNotas.
     */
    distinct?: ItemNotaScalarFieldEnum | ItemNotaScalarFieldEnum[]
  }

  /**
   * ItemNota findFirstOrThrow
   */
  export type ItemNotaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    /**
     * Filter, which ItemNota to fetch.
     */
    where?: ItemNotaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItemNotas to fetch.
     */
    orderBy?: ItemNotaOrderByWithRelationInput | ItemNotaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ItemNotas.
     */
    cursor?: ItemNotaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItemNotas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItemNotas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ItemNotas.
     */
    distinct?: ItemNotaScalarFieldEnum | ItemNotaScalarFieldEnum[]
  }

  /**
   * ItemNota findMany
   */
  export type ItemNotaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    /**
     * Filter, which ItemNotas to fetch.
     */
    where?: ItemNotaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItemNotas to fetch.
     */
    orderBy?: ItemNotaOrderByWithRelationInput | ItemNotaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ItemNotas.
     */
    cursor?: ItemNotaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItemNotas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItemNotas.
     */
    skip?: number
    distinct?: ItemNotaScalarFieldEnum | ItemNotaScalarFieldEnum[]
  }

  /**
   * ItemNota create
   */
  export type ItemNotaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    /**
     * The data needed to create a ItemNota.
     */
    data: XOR<ItemNotaCreateInput, ItemNotaUncheckedCreateInput>
  }

  /**
   * ItemNota createMany
   */
  export type ItemNotaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ItemNotas.
     */
    data: ItemNotaCreateManyInput | ItemNotaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ItemNota createManyAndReturn
   */
  export type ItemNotaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * The data used to create many ItemNotas.
     */
    data: ItemNotaCreateManyInput | ItemNotaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ItemNota update
   */
  export type ItemNotaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    /**
     * The data needed to update a ItemNota.
     */
    data: XOR<ItemNotaUpdateInput, ItemNotaUncheckedUpdateInput>
    /**
     * Choose, which ItemNota to update.
     */
    where: ItemNotaWhereUniqueInput
  }

  /**
   * ItemNota updateMany
   */
  export type ItemNotaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ItemNotas.
     */
    data: XOR<ItemNotaUpdateManyMutationInput, ItemNotaUncheckedUpdateManyInput>
    /**
     * Filter which ItemNotas to update
     */
    where?: ItemNotaWhereInput
    /**
     * Limit how many ItemNotas to update.
     */
    limit?: number
  }

  /**
   * ItemNota updateManyAndReturn
   */
  export type ItemNotaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * The data used to update ItemNotas.
     */
    data: XOR<ItemNotaUpdateManyMutationInput, ItemNotaUncheckedUpdateManyInput>
    /**
     * Filter which ItemNotas to update
     */
    where?: ItemNotaWhereInput
    /**
     * Limit how many ItemNotas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ItemNota upsert
   */
  export type ItemNotaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    /**
     * The filter to search for the ItemNota to update in case it exists.
     */
    where: ItemNotaWhereUniqueInput
    /**
     * In case the ItemNota found by the `where` argument doesn't exist, create a new ItemNota with this data.
     */
    create: XOR<ItemNotaCreateInput, ItemNotaUncheckedCreateInput>
    /**
     * In case the ItemNota was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ItemNotaUpdateInput, ItemNotaUncheckedUpdateInput>
  }

  /**
   * ItemNota delete
   */
  export type ItemNotaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
    /**
     * Filter which ItemNota to delete.
     */
    where: ItemNotaWhereUniqueInput
  }

  /**
   * ItemNota deleteMany
   */
  export type ItemNotaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ItemNotas to delete
     */
    where?: ItemNotaWhereInput
    /**
     * Limit how many ItemNotas to delete.
     */
    limit?: number
  }

  /**
   * ItemNota without action
   */
  export type ItemNotaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemNota
     */
    select?: ItemNotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemNota
     */
    omit?: ItemNotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemNotaInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    name: 'name',
    company: 'company',
    erpType: 'erpType',
    themeColor: 'themeColor',
    blingAccessToken: 'blingAccessToken',
    blingRefreshToken: 'blingRefreshToken',
    blingTokenExpires: 'blingTokenExpires'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const NotaFiscalScalarFieldEnum: {
    id: 'id',
    numero: 'numero',
    fornecedor: 'fornecedor',
    transportadora: 'transportadora',
    data_emissao: 'data_emissao',
    status: 'status',
    userId: 'userId'
  };

  export type NotaFiscalScalarFieldEnum = (typeof NotaFiscalScalarFieldEnum)[keyof typeof NotaFiscalScalarFieldEnum]


  export const ItemNotaScalarFieldEnum: {
    id: 'id',
    ean: 'ean',
    nome: 'nome',
    qtd_esperada: 'qtd_esperada',
    qtd_conferida: 'qtd_conferida',
    notaId: 'notaId'
  };

  export type ItemNotaScalarFieldEnum = (typeof ItemNotaScalarFieldEnum)[keyof typeof ItemNotaScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'StatusNF'
   */
  export type EnumStatusNFFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusNF'>
    


  /**
   * Reference to a field of type 'StatusNF[]'
   */
  export type ListEnumStatusNFFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusNF[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    company?: StringFilter<"User"> | string
    erpType?: StringFilter<"User"> | string
    themeColor?: StringFilter<"User"> | string
    blingAccessToken?: StringNullableFilter<"User"> | string | null
    blingRefreshToken?: StringNullableFilter<"User"> | string | null
    blingTokenExpires?: DateTimeNullableFilter<"User"> | Date | string | null
    notas?: NotaFiscalListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    company?: SortOrder
    erpType?: SortOrder
    themeColor?: SortOrder
    blingAccessToken?: SortOrderInput | SortOrder
    blingRefreshToken?: SortOrderInput | SortOrder
    blingTokenExpires?: SortOrderInput | SortOrder
    notas?: NotaFiscalOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    company?: StringFilter<"User"> | string
    erpType?: StringFilter<"User"> | string
    themeColor?: StringFilter<"User"> | string
    blingAccessToken?: StringNullableFilter<"User"> | string | null
    blingRefreshToken?: StringNullableFilter<"User"> | string | null
    blingTokenExpires?: DateTimeNullableFilter<"User"> | Date | string | null
    notas?: NotaFiscalListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    company?: SortOrder
    erpType?: SortOrder
    themeColor?: SortOrder
    blingAccessToken?: SortOrderInput | SortOrder
    blingRefreshToken?: SortOrderInput | SortOrder
    blingTokenExpires?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    company?: StringWithAggregatesFilter<"User"> | string
    erpType?: StringWithAggregatesFilter<"User"> | string
    themeColor?: StringWithAggregatesFilter<"User"> | string
    blingAccessToken?: StringNullableWithAggregatesFilter<"User"> | string | null
    blingRefreshToken?: StringNullableWithAggregatesFilter<"User"> | string | null
    blingTokenExpires?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
  }

  export type NotaFiscalWhereInput = {
    AND?: NotaFiscalWhereInput | NotaFiscalWhereInput[]
    OR?: NotaFiscalWhereInput[]
    NOT?: NotaFiscalWhereInput | NotaFiscalWhereInput[]
    id?: IntFilter<"NotaFiscal"> | number
    numero?: StringFilter<"NotaFiscal"> | string
    fornecedor?: StringFilter<"NotaFiscal"> | string
    transportadora?: StringFilter<"NotaFiscal"> | string
    data_emissao?: DateTimeFilter<"NotaFiscal"> | Date | string
    status?: EnumStatusNFFilter<"NotaFiscal"> | $Enums.StatusNF
    userId?: IntFilter<"NotaFiscal"> | number
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    itens?: ItemNotaListRelationFilter
  }

  export type NotaFiscalOrderByWithRelationInput = {
    id?: SortOrder
    numero?: SortOrder
    fornecedor?: SortOrder
    transportadora?: SortOrder
    data_emissao?: SortOrder
    status?: SortOrder
    userId?: SortOrder
    user?: UserOrderByWithRelationInput
    itens?: ItemNotaOrderByRelationAggregateInput
  }

  export type NotaFiscalWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    numero?: string
    AND?: NotaFiscalWhereInput | NotaFiscalWhereInput[]
    OR?: NotaFiscalWhereInput[]
    NOT?: NotaFiscalWhereInput | NotaFiscalWhereInput[]
    fornecedor?: StringFilter<"NotaFiscal"> | string
    transportadora?: StringFilter<"NotaFiscal"> | string
    data_emissao?: DateTimeFilter<"NotaFiscal"> | Date | string
    status?: EnumStatusNFFilter<"NotaFiscal"> | $Enums.StatusNF
    userId?: IntFilter<"NotaFiscal"> | number
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    itens?: ItemNotaListRelationFilter
  }, "id" | "numero">

  export type NotaFiscalOrderByWithAggregationInput = {
    id?: SortOrder
    numero?: SortOrder
    fornecedor?: SortOrder
    transportadora?: SortOrder
    data_emissao?: SortOrder
    status?: SortOrder
    userId?: SortOrder
    _count?: NotaFiscalCountOrderByAggregateInput
    _avg?: NotaFiscalAvgOrderByAggregateInput
    _max?: NotaFiscalMaxOrderByAggregateInput
    _min?: NotaFiscalMinOrderByAggregateInput
    _sum?: NotaFiscalSumOrderByAggregateInput
  }

  export type NotaFiscalScalarWhereWithAggregatesInput = {
    AND?: NotaFiscalScalarWhereWithAggregatesInput | NotaFiscalScalarWhereWithAggregatesInput[]
    OR?: NotaFiscalScalarWhereWithAggregatesInput[]
    NOT?: NotaFiscalScalarWhereWithAggregatesInput | NotaFiscalScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"NotaFiscal"> | number
    numero?: StringWithAggregatesFilter<"NotaFiscal"> | string
    fornecedor?: StringWithAggregatesFilter<"NotaFiscal"> | string
    transportadora?: StringWithAggregatesFilter<"NotaFiscal"> | string
    data_emissao?: DateTimeWithAggregatesFilter<"NotaFiscal"> | Date | string
    status?: EnumStatusNFWithAggregatesFilter<"NotaFiscal"> | $Enums.StatusNF
    userId?: IntWithAggregatesFilter<"NotaFiscal"> | number
  }

  export type ItemNotaWhereInput = {
    AND?: ItemNotaWhereInput | ItemNotaWhereInput[]
    OR?: ItemNotaWhereInput[]
    NOT?: ItemNotaWhereInput | ItemNotaWhereInput[]
    id?: IntFilter<"ItemNota"> | number
    ean?: StringFilter<"ItemNota"> | string
    nome?: StringFilter<"ItemNota"> | string
    qtd_esperada?: IntFilter<"ItemNota"> | number
    qtd_conferida?: IntFilter<"ItemNota"> | number
    notaId?: IntFilter<"ItemNota"> | number
    nota?: XOR<NotaFiscalScalarRelationFilter, NotaFiscalWhereInput>
  }

  export type ItemNotaOrderByWithRelationInput = {
    id?: SortOrder
    ean?: SortOrder
    nome?: SortOrder
    qtd_esperada?: SortOrder
    qtd_conferida?: SortOrder
    notaId?: SortOrder
    nota?: NotaFiscalOrderByWithRelationInput
  }

  export type ItemNotaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ItemNotaWhereInput | ItemNotaWhereInput[]
    OR?: ItemNotaWhereInput[]
    NOT?: ItemNotaWhereInput | ItemNotaWhereInput[]
    ean?: StringFilter<"ItemNota"> | string
    nome?: StringFilter<"ItemNota"> | string
    qtd_esperada?: IntFilter<"ItemNota"> | number
    qtd_conferida?: IntFilter<"ItemNota"> | number
    notaId?: IntFilter<"ItemNota"> | number
    nota?: XOR<NotaFiscalScalarRelationFilter, NotaFiscalWhereInput>
  }, "id">

  export type ItemNotaOrderByWithAggregationInput = {
    id?: SortOrder
    ean?: SortOrder
    nome?: SortOrder
    qtd_esperada?: SortOrder
    qtd_conferida?: SortOrder
    notaId?: SortOrder
    _count?: ItemNotaCountOrderByAggregateInput
    _avg?: ItemNotaAvgOrderByAggregateInput
    _max?: ItemNotaMaxOrderByAggregateInput
    _min?: ItemNotaMinOrderByAggregateInput
    _sum?: ItemNotaSumOrderByAggregateInput
  }

  export type ItemNotaScalarWhereWithAggregatesInput = {
    AND?: ItemNotaScalarWhereWithAggregatesInput | ItemNotaScalarWhereWithAggregatesInput[]
    OR?: ItemNotaScalarWhereWithAggregatesInput[]
    NOT?: ItemNotaScalarWhereWithAggregatesInput | ItemNotaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ItemNota"> | number
    ean?: StringWithAggregatesFilter<"ItemNota"> | string
    nome?: StringWithAggregatesFilter<"ItemNota"> | string
    qtd_esperada?: IntWithAggregatesFilter<"ItemNota"> | number
    qtd_conferida?: IntWithAggregatesFilter<"ItemNota"> | number
    notaId?: IntWithAggregatesFilter<"ItemNota"> | number
  }

  export type UserCreateInput = {
    email: string
    password: string
    name: string
    company?: string
    erpType?: string
    themeColor?: string
    blingAccessToken?: string | null
    blingRefreshToken?: string | null
    blingTokenExpires?: Date | string | null
    notas?: NotaFiscalCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    email: string
    password: string
    name: string
    company?: string
    erpType?: string
    themeColor?: string
    blingAccessToken?: string | null
    blingRefreshToken?: string | null
    blingTokenExpires?: Date | string | null
    notas?: NotaFiscalUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    erpType?: StringFieldUpdateOperationsInput | string
    themeColor?: StringFieldUpdateOperationsInput | string
    blingAccessToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notas?: NotaFiscalUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    erpType?: StringFieldUpdateOperationsInput | string
    themeColor?: StringFieldUpdateOperationsInput | string
    blingAccessToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notas?: NotaFiscalUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    email: string
    password: string
    name: string
    company?: string
    erpType?: string
    themeColor?: string
    blingAccessToken?: string | null
    blingRefreshToken?: string | null
    blingTokenExpires?: Date | string | null
  }

  export type UserUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    erpType?: StringFieldUpdateOperationsInput | string
    themeColor?: StringFieldUpdateOperationsInput | string
    blingAccessToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    erpType?: StringFieldUpdateOperationsInput | string
    themeColor?: StringFieldUpdateOperationsInput | string
    blingAccessToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotaFiscalCreateInput = {
    numero: string
    fornecedor: string
    transportadora: string
    data_emissao?: Date | string
    status?: $Enums.StatusNF
    user: UserCreateNestedOneWithoutNotasInput
    itens?: ItemNotaCreateNestedManyWithoutNotaInput
  }

  export type NotaFiscalUncheckedCreateInput = {
    id?: number
    numero: string
    fornecedor: string
    transportadora: string
    data_emissao?: Date | string
    status?: $Enums.StatusNF
    userId: number
    itens?: ItemNotaUncheckedCreateNestedManyWithoutNotaInput
  }

  export type NotaFiscalUpdateInput = {
    numero?: StringFieldUpdateOperationsInput | string
    fornecedor?: StringFieldUpdateOperationsInput | string
    transportadora?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusNFFieldUpdateOperationsInput | $Enums.StatusNF
    user?: UserUpdateOneRequiredWithoutNotasNestedInput
    itens?: ItemNotaUpdateManyWithoutNotaNestedInput
  }

  export type NotaFiscalUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    numero?: StringFieldUpdateOperationsInput | string
    fornecedor?: StringFieldUpdateOperationsInput | string
    transportadora?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusNFFieldUpdateOperationsInput | $Enums.StatusNF
    userId?: IntFieldUpdateOperationsInput | number
    itens?: ItemNotaUncheckedUpdateManyWithoutNotaNestedInput
  }

  export type NotaFiscalCreateManyInput = {
    id?: number
    numero: string
    fornecedor: string
    transportadora: string
    data_emissao?: Date | string
    status?: $Enums.StatusNF
    userId: number
  }

  export type NotaFiscalUpdateManyMutationInput = {
    numero?: StringFieldUpdateOperationsInput | string
    fornecedor?: StringFieldUpdateOperationsInput | string
    transportadora?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusNFFieldUpdateOperationsInput | $Enums.StatusNF
  }

  export type NotaFiscalUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    numero?: StringFieldUpdateOperationsInput | string
    fornecedor?: StringFieldUpdateOperationsInput | string
    transportadora?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusNFFieldUpdateOperationsInput | $Enums.StatusNF
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type ItemNotaCreateInput = {
    ean: string
    nome: string
    qtd_esperada: number
    qtd_conferida?: number
    nota: NotaFiscalCreateNestedOneWithoutItensInput
  }

  export type ItemNotaUncheckedCreateInput = {
    id?: number
    ean: string
    nome: string
    qtd_esperada: number
    qtd_conferida?: number
    notaId: number
  }

  export type ItemNotaUpdateInput = {
    ean?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    qtd_esperada?: IntFieldUpdateOperationsInput | number
    qtd_conferida?: IntFieldUpdateOperationsInput | number
    nota?: NotaFiscalUpdateOneRequiredWithoutItensNestedInput
  }

  export type ItemNotaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    ean?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    qtd_esperada?: IntFieldUpdateOperationsInput | number
    qtd_conferida?: IntFieldUpdateOperationsInput | number
    notaId?: IntFieldUpdateOperationsInput | number
  }

  export type ItemNotaCreateManyInput = {
    id?: number
    ean: string
    nome: string
    qtd_esperada: number
    qtd_conferida?: number
    notaId: number
  }

  export type ItemNotaUpdateManyMutationInput = {
    ean?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    qtd_esperada?: IntFieldUpdateOperationsInput | number
    qtd_conferida?: IntFieldUpdateOperationsInput | number
  }

  export type ItemNotaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    ean?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    qtd_esperada?: IntFieldUpdateOperationsInput | number
    qtd_conferida?: IntFieldUpdateOperationsInput | number
    notaId?: IntFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NotaFiscalListRelationFilter = {
    every?: NotaFiscalWhereInput
    some?: NotaFiscalWhereInput
    none?: NotaFiscalWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type NotaFiscalOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    company?: SortOrder
    erpType?: SortOrder
    themeColor?: SortOrder
    blingAccessToken?: SortOrder
    blingRefreshToken?: SortOrder
    blingTokenExpires?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    company?: SortOrder
    erpType?: SortOrder
    themeColor?: SortOrder
    blingAccessToken?: SortOrder
    blingRefreshToken?: SortOrder
    blingTokenExpires?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    company?: SortOrder
    erpType?: SortOrder
    themeColor?: SortOrder
    blingAccessToken?: SortOrder
    blingRefreshToken?: SortOrder
    blingTokenExpires?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type EnumStatusNFFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNF | EnumStatusNFFieldRefInput<$PrismaModel>
    in?: $Enums.StatusNF[] | ListEnumStatusNFFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusNF[] | ListEnumStatusNFFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusNFFilter<$PrismaModel> | $Enums.StatusNF
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ItemNotaListRelationFilter = {
    every?: ItemNotaWhereInput
    some?: ItemNotaWhereInput
    none?: ItemNotaWhereInput
  }

  export type ItemNotaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NotaFiscalCountOrderByAggregateInput = {
    id?: SortOrder
    numero?: SortOrder
    fornecedor?: SortOrder
    transportadora?: SortOrder
    data_emissao?: SortOrder
    status?: SortOrder
    userId?: SortOrder
  }

  export type NotaFiscalAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type NotaFiscalMaxOrderByAggregateInput = {
    id?: SortOrder
    numero?: SortOrder
    fornecedor?: SortOrder
    transportadora?: SortOrder
    data_emissao?: SortOrder
    status?: SortOrder
    userId?: SortOrder
  }

  export type NotaFiscalMinOrderByAggregateInput = {
    id?: SortOrder
    numero?: SortOrder
    fornecedor?: SortOrder
    transportadora?: SortOrder
    data_emissao?: SortOrder
    status?: SortOrder
    userId?: SortOrder
  }

  export type NotaFiscalSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumStatusNFWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNF | EnumStatusNFFieldRefInput<$PrismaModel>
    in?: $Enums.StatusNF[] | ListEnumStatusNFFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusNF[] | ListEnumStatusNFFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusNFWithAggregatesFilter<$PrismaModel> | $Enums.StatusNF
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusNFFilter<$PrismaModel>
    _max?: NestedEnumStatusNFFilter<$PrismaModel>
  }

  export type NotaFiscalScalarRelationFilter = {
    is?: NotaFiscalWhereInput
    isNot?: NotaFiscalWhereInput
  }

  export type ItemNotaCountOrderByAggregateInput = {
    id?: SortOrder
    ean?: SortOrder
    nome?: SortOrder
    qtd_esperada?: SortOrder
    qtd_conferida?: SortOrder
    notaId?: SortOrder
  }

  export type ItemNotaAvgOrderByAggregateInput = {
    id?: SortOrder
    qtd_esperada?: SortOrder
    qtd_conferida?: SortOrder
    notaId?: SortOrder
  }

  export type ItemNotaMaxOrderByAggregateInput = {
    id?: SortOrder
    ean?: SortOrder
    nome?: SortOrder
    qtd_esperada?: SortOrder
    qtd_conferida?: SortOrder
    notaId?: SortOrder
  }

  export type ItemNotaMinOrderByAggregateInput = {
    id?: SortOrder
    ean?: SortOrder
    nome?: SortOrder
    qtd_esperada?: SortOrder
    qtd_conferida?: SortOrder
    notaId?: SortOrder
  }

  export type ItemNotaSumOrderByAggregateInput = {
    id?: SortOrder
    qtd_esperada?: SortOrder
    qtd_conferida?: SortOrder
    notaId?: SortOrder
  }

  export type NotaFiscalCreateNestedManyWithoutUserInput = {
    create?: XOR<NotaFiscalCreateWithoutUserInput, NotaFiscalUncheckedCreateWithoutUserInput> | NotaFiscalCreateWithoutUserInput[] | NotaFiscalUncheckedCreateWithoutUserInput[]
    connectOrCreate?: NotaFiscalCreateOrConnectWithoutUserInput | NotaFiscalCreateOrConnectWithoutUserInput[]
    createMany?: NotaFiscalCreateManyUserInputEnvelope
    connect?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
  }

  export type NotaFiscalUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<NotaFiscalCreateWithoutUserInput, NotaFiscalUncheckedCreateWithoutUserInput> | NotaFiscalCreateWithoutUserInput[] | NotaFiscalUncheckedCreateWithoutUserInput[]
    connectOrCreate?: NotaFiscalCreateOrConnectWithoutUserInput | NotaFiscalCreateOrConnectWithoutUserInput[]
    createMany?: NotaFiscalCreateManyUserInputEnvelope
    connect?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NotaFiscalUpdateManyWithoutUserNestedInput = {
    create?: XOR<NotaFiscalCreateWithoutUserInput, NotaFiscalUncheckedCreateWithoutUserInput> | NotaFiscalCreateWithoutUserInput[] | NotaFiscalUncheckedCreateWithoutUserInput[]
    connectOrCreate?: NotaFiscalCreateOrConnectWithoutUserInput | NotaFiscalCreateOrConnectWithoutUserInput[]
    upsert?: NotaFiscalUpsertWithWhereUniqueWithoutUserInput | NotaFiscalUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: NotaFiscalCreateManyUserInputEnvelope
    set?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
    disconnect?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
    delete?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
    connect?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
    update?: NotaFiscalUpdateWithWhereUniqueWithoutUserInput | NotaFiscalUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: NotaFiscalUpdateManyWithWhereWithoutUserInput | NotaFiscalUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: NotaFiscalScalarWhereInput | NotaFiscalScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NotaFiscalUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<NotaFiscalCreateWithoutUserInput, NotaFiscalUncheckedCreateWithoutUserInput> | NotaFiscalCreateWithoutUserInput[] | NotaFiscalUncheckedCreateWithoutUserInput[]
    connectOrCreate?: NotaFiscalCreateOrConnectWithoutUserInput | NotaFiscalCreateOrConnectWithoutUserInput[]
    upsert?: NotaFiscalUpsertWithWhereUniqueWithoutUserInput | NotaFiscalUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: NotaFiscalCreateManyUserInputEnvelope
    set?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
    disconnect?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
    delete?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
    connect?: NotaFiscalWhereUniqueInput | NotaFiscalWhereUniqueInput[]
    update?: NotaFiscalUpdateWithWhereUniqueWithoutUserInput | NotaFiscalUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: NotaFiscalUpdateManyWithWhereWithoutUserInput | NotaFiscalUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: NotaFiscalScalarWhereInput | NotaFiscalScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutNotasInput = {
    create?: XOR<UserCreateWithoutNotasInput, UserUncheckedCreateWithoutNotasInput>
    connectOrCreate?: UserCreateOrConnectWithoutNotasInput
    connect?: UserWhereUniqueInput
  }

  export type ItemNotaCreateNestedManyWithoutNotaInput = {
    create?: XOR<ItemNotaCreateWithoutNotaInput, ItemNotaUncheckedCreateWithoutNotaInput> | ItemNotaCreateWithoutNotaInput[] | ItemNotaUncheckedCreateWithoutNotaInput[]
    connectOrCreate?: ItemNotaCreateOrConnectWithoutNotaInput | ItemNotaCreateOrConnectWithoutNotaInput[]
    createMany?: ItemNotaCreateManyNotaInputEnvelope
    connect?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
  }

  export type ItemNotaUncheckedCreateNestedManyWithoutNotaInput = {
    create?: XOR<ItemNotaCreateWithoutNotaInput, ItemNotaUncheckedCreateWithoutNotaInput> | ItemNotaCreateWithoutNotaInput[] | ItemNotaUncheckedCreateWithoutNotaInput[]
    connectOrCreate?: ItemNotaCreateOrConnectWithoutNotaInput | ItemNotaCreateOrConnectWithoutNotaInput[]
    createMany?: ItemNotaCreateManyNotaInputEnvelope
    connect?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type EnumStatusNFFieldUpdateOperationsInput = {
    set?: $Enums.StatusNF
  }

  export type UserUpdateOneRequiredWithoutNotasNestedInput = {
    create?: XOR<UserCreateWithoutNotasInput, UserUncheckedCreateWithoutNotasInput>
    connectOrCreate?: UserCreateOrConnectWithoutNotasInput
    upsert?: UserUpsertWithoutNotasInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutNotasInput, UserUpdateWithoutNotasInput>, UserUncheckedUpdateWithoutNotasInput>
  }

  export type ItemNotaUpdateManyWithoutNotaNestedInput = {
    create?: XOR<ItemNotaCreateWithoutNotaInput, ItemNotaUncheckedCreateWithoutNotaInput> | ItemNotaCreateWithoutNotaInput[] | ItemNotaUncheckedCreateWithoutNotaInput[]
    connectOrCreate?: ItemNotaCreateOrConnectWithoutNotaInput | ItemNotaCreateOrConnectWithoutNotaInput[]
    upsert?: ItemNotaUpsertWithWhereUniqueWithoutNotaInput | ItemNotaUpsertWithWhereUniqueWithoutNotaInput[]
    createMany?: ItemNotaCreateManyNotaInputEnvelope
    set?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
    disconnect?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
    delete?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
    connect?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
    update?: ItemNotaUpdateWithWhereUniqueWithoutNotaInput | ItemNotaUpdateWithWhereUniqueWithoutNotaInput[]
    updateMany?: ItemNotaUpdateManyWithWhereWithoutNotaInput | ItemNotaUpdateManyWithWhereWithoutNotaInput[]
    deleteMany?: ItemNotaScalarWhereInput | ItemNotaScalarWhereInput[]
  }

  export type ItemNotaUncheckedUpdateManyWithoutNotaNestedInput = {
    create?: XOR<ItemNotaCreateWithoutNotaInput, ItemNotaUncheckedCreateWithoutNotaInput> | ItemNotaCreateWithoutNotaInput[] | ItemNotaUncheckedCreateWithoutNotaInput[]
    connectOrCreate?: ItemNotaCreateOrConnectWithoutNotaInput | ItemNotaCreateOrConnectWithoutNotaInput[]
    upsert?: ItemNotaUpsertWithWhereUniqueWithoutNotaInput | ItemNotaUpsertWithWhereUniqueWithoutNotaInput[]
    createMany?: ItemNotaCreateManyNotaInputEnvelope
    set?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
    disconnect?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
    delete?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
    connect?: ItemNotaWhereUniqueInput | ItemNotaWhereUniqueInput[]
    update?: ItemNotaUpdateWithWhereUniqueWithoutNotaInput | ItemNotaUpdateWithWhereUniqueWithoutNotaInput[]
    updateMany?: ItemNotaUpdateManyWithWhereWithoutNotaInput | ItemNotaUpdateManyWithWhereWithoutNotaInput[]
    deleteMany?: ItemNotaScalarWhereInput | ItemNotaScalarWhereInput[]
  }

  export type NotaFiscalCreateNestedOneWithoutItensInput = {
    create?: XOR<NotaFiscalCreateWithoutItensInput, NotaFiscalUncheckedCreateWithoutItensInput>
    connectOrCreate?: NotaFiscalCreateOrConnectWithoutItensInput
    connect?: NotaFiscalWhereUniqueInput
  }

  export type NotaFiscalUpdateOneRequiredWithoutItensNestedInput = {
    create?: XOR<NotaFiscalCreateWithoutItensInput, NotaFiscalUncheckedCreateWithoutItensInput>
    connectOrCreate?: NotaFiscalCreateOrConnectWithoutItensInput
    upsert?: NotaFiscalUpsertWithoutItensInput
    connect?: NotaFiscalWhereUniqueInput
    update?: XOR<XOR<NotaFiscalUpdateToOneWithWhereWithoutItensInput, NotaFiscalUpdateWithoutItensInput>, NotaFiscalUncheckedUpdateWithoutItensInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedEnumStatusNFFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNF | EnumStatusNFFieldRefInput<$PrismaModel>
    in?: $Enums.StatusNF[] | ListEnumStatusNFFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusNF[] | ListEnumStatusNFFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusNFFilter<$PrismaModel> | $Enums.StatusNF
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumStatusNFWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNF | EnumStatusNFFieldRefInput<$PrismaModel>
    in?: $Enums.StatusNF[] | ListEnumStatusNFFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusNF[] | ListEnumStatusNFFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusNFWithAggregatesFilter<$PrismaModel> | $Enums.StatusNF
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusNFFilter<$PrismaModel>
    _max?: NestedEnumStatusNFFilter<$PrismaModel>
  }

  export type NotaFiscalCreateWithoutUserInput = {
    numero: string
    fornecedor: string
    transportadora: string
    data_emissao?: Date | string
    status?: $Enums.StatusNF
    itens?: ItemNotaCreateNestedManyWithoutNotaInput
  }

  export type NotaFiscalUncheckedCreateWithoutUserInput = {
    id?: number
    numero: string
    fornecedor: string
    transportadora: string
    data_emissao?: Date | string
    status?: $Enums.StatusNF
    itens?: ItemNotaUncheckedCreateNestedManyWithoutNotaInput
  }

  export type NotaFiscalCreateOrConnectWithoutUserInput = {
    where: NotaFiscalWhereUniqueInput
    create: XOR<NotaFiscalCreateWithoutUserInput, NotaFiscalUncheckedCreateWithoutUserInput>
  }

  export type NotaFiscalCreateManyUserInputEnvelope = {
    data: NotaFiscalCreateManyUserInput | NotaFiscalCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type NotaFiscalUpsertWithWhereUniqueWithoutUserInput = {
    where: NotaFiscalWhereUniqueInput
    update: XOR<NotaFiscalUpdateWithoutUserInput, NotaFiscalUncheckedUpdateWithoutUserInput>
    create: XOR<NotaFiscalCreateWithoutUserInput, NotaFiscalUncheckedCreateWithoutUserInput>
  }

  export type NotaFiscalUpdateWithWhereUniqueWithoutUserInput = {
    where: NotaFiscalWhereUniqueInput
    data: XOR<NotaFiscalUpdateWithoutUserInput, NotaFiscalUncheckedUpdateWithoutUserInput>
  }

  export type NotaFiscalUpdateManyWithWhereWithoutUserInput = {
    where: NotaFiscalScalarWhereInput
    data: XOR<NotaFiscalUpdateManyMutationInput, NotaFiscalUncheckedUpdateManyWithoutUserInput>
  }

  export type NotaFiscalScalarWhereInput = {
    AND?: NotaFiscalScalarWhereInput | NotaFiscalScalarWhereInput[]
    OR?: NotaFiscalScalarWhereInput[]
    NOT?: NotaFiscalScalarWhereInput | NotaFiscalScalarWhereInput[]
    id?: IntFilter<"NotaFiscal"> | number
    numero?: StringFilter<"NotaFiscal"> | string
    fornecedor?: StringFilter<"NotaFiscal"> | string
    transportadora?: StringFilter<"NotaFiscal"> | string
    data_emissao?: DateTimeFilter<"NotaFiscal"> | Date | string
    status?: EnumStatusNFFilter<"NotaFiscal"> | $Enums.StatusNF
    userId?: IntFilter<"NotaFiscal"> | number
  }

  export type UserCreateWithoutNotasInput = {
    email: string
    password: string
    name: string
    company?: string
    erpType?: string
    themeColor?: string
    blingAccessToken?: string | null
    blingRefreshToken?: string | null
    blingTokenExpires?: Date | string | null
  }

  export type UserUncheckedCreateWithoutNotasInput = {
    id?: number
    email: string
    password: string
    name: string
    company?: string
    erpType?: string
    themeColor?: string
    blingAccessToken?: string | null
    blingRefreshToken?: string | null
    blingTokenExpires?: Date | string | null
  }

  export type UserCreateOrConnectWithoutNotasInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutNotasInput, UserUncheckedCreateWithoutNotasInput>
  }

  export type ItemNotaCreateWithoutNotaInput = {
    ean: string
    nome: string
    qtd_esperada: number
    qtd_conferida?: number
  }

  export type ItemNotaUncheckedCreateWithoutNotaInput = {
    id?: number
    ean: string
    nome: string
    qtd_esperada: number
    qtd_conferida?: number
  }

  export type ItemNotaCreateOrConnectWithoutNotaInput = {
    where: ItemNotaWhereUniqueInput
    create: XOR<ItemNotaCreateWithoutNotaInput, ItemNotaUncheckedCreateWithoutNotaInput>
  }

  export type ItemNotaCreateManyNotaInputEnvelope = {
    data: ItemNotaCreateManyNotaInput | ItemNotaCreateManyNotaInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutNotasInput = {
    update: XOR<UserUpdateWithoutNotasInput, UserUncheckedUpdateWithoutNotasInput>
    create: XOR<UserCreateWithoutNotasInput, UserUncheckedCreateWithoutNotasInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutNotasInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutNotasInput, UserUncheckedUpdateWithoutNotasInput>
  }

  export type UserUpdateWithoutNotasInput = {
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    erpType?: StringFieldUpdateOperationsInput | string
    themeColor?: StringFieldUpdateOperationsInput | string
    blingAccessToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateWithoutNotasInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    erpType?: StringFieldUpdateOperationsInput | string
    themeColor?: StringFieldUpdateOperationsInput | string
    blingAccessToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    blingTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ItemNotaUpsertWithWhereUniqueWithoutNotaInput = {
    where: ItemNotaWhereUniqueInput
    update: XOR<ItemNotaUpdateWithoutNotaInput, ItemNotaUncheckedUpdateWithoutNotaInput>
    create: XOR<ItemNotaCreateWithoutNotaInput, ItemNotaUncheckedCreateWithoutNotaInput>
  }

  export type ItemNotaUpdateWithWhereUniqueWithoutNotaInput = {
    where: ItemNotaWhereUniqueInput
    data: XOR<ItemNotaUpdateWithoutNotaInput, ItemNotaUncheckedUpdateWithoutNotaInput>
  }

  export type ItemNotaUpdateManyWithWhereWithoutNotaInput = {
    where: ItemNotaScalarWhereInput
    data: XOR<ItemNotaUpdateManyMutationInput, ItemNotaUncheckedUpdateManyWithoutNotaInput>
  }

  export type ItemNotaScalarWhereInput = {
    AND?: ItemNotaScalarWhereInput | ItemNotaScalarWhereInput[]
    OR?: ItemNotaScalarWhereInput[]
    NOT?: ItemNotaScalarWhereInput | ItemNotaScalarWhereInput[]
    id?: IntFilter<"ItemNota"> | number
    ean?: StringFilter<"ItemNota"> | string
    nome?: StringFilter<"ItemNota"> | string
    qtd_esperada?: IntFilter<"ItemNota"> | number
    qtd_conferida?: IntFilter<"ItemNota"> | number
    notaId?: IntFilter<"ItemNota"> | number
  }

  export type NotaFiscalCreateWithoutItensInput = {
    numero: string
    fornecedor: string
    transportadora: string
    data_emissao?: Date | string
    status?: $Enums.StatusNF
    user: UserCreateNestedOneWithoutNotasInput
  }

  export type NotaFiscalUncheckedCreateWithoutItensInput = {
    id?: number
    numero: string
    fornecedor: string
    transportadora: string
    data_emissao?: Date | string
    status?: $Enums.StatusNF
    userId: number
  }

  export type NotaFiscalCreateOrConnectWithoutItensInput = {
    where: NotaFiscalWhereUniqueInput
    create: XOR<NotaFiscalCreateWithoutItensInput, NotaFiscalUncheckedCreateWithoutItensInput>
  }

  export type NotaFiscalUpsertWithoutItensInput = {
    update: XOR<NotaFiscalUpdateWithoutItensInput, NotaFiscalUncheckedUpdateWithoutItensInput>
    create: XOR<NotaFiscalCreateWithoutItensInput, NotaFiscalUncheckedCreateWithoutItensInput>
    where?: NotaFiscalWhereInput
  }

  export type NotaFiscalUpdateToOneWithWhereWithoutItensInput = {
    where?: NotaFiscalWhereInput
    data: XOR<NotaFiscalUpdateWithoutItensInput, NotaFiscalUncheckedUpdateWithoutItensInput>
  }

  export type NotaFiscalUpdateWithoutItensInput = {
    numero?: StringFieldUpdateOperationsInput | string
    fornecedor?: StringFieldUpdateOperationsInput | string
    transportadora?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusNFFieldUpdateOperationsInput | $Enums.StatusNF
    user?: UserUpdateOneRequiredWithoutNotasNestedInput
  }

  export type NotaFiscalUncheckedUpdateWithoutItensInput = {
    id?: IntFieldUpdateOperationsInput | number
    numero?: StringFieldUpdateOperationsInput | string
    fornecedor?: StringFieldUpdateOperationsInput | string
    transportadora?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusNFFieldUpdateOperationsInput | $Enums.StatusNF
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type NotaFiscalCreateManyUserInput = {
    id?: number
    numero: string
    fornecedor: string
    transportadora: string
    data_emissao?: Date | string
    status?: $Enums.StatusNF
  }

  export type NotaFiscalUpdateWithoutUserInput = {
    numero?: StringFieldUpdateOperationsInput | string
    fornecedor?: StringFieldUpdateOperationsInput | string
    transportadora?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusNFFieldUpdateOperationsInput | $Enums.StatusNF
    itens?: ItemNotaUpdateManyWithoutNotaNestedInput
  }

  export type NotaFiscalUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    numero?: StringFieldUpdateOperationsInput | string
    fornecedor?: StringFieldUpdateOperationsInput | string
    transportadora?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusNFFieldUpdateOperationsInput | $Enums.StatusNF
    itens?: ItemNotaUncheckedUpdateManyWithoutNotaNestedInput
  }

  export type NotaFiscalUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    numero?: StringFieldUpdateOperationsInput | string
    fornecedor?: StringFieldUpdateOperationsInput | string
    transportadora?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusNFFieldUpdateOperationsInput | $Enums.StatusNF
  }

  export type ItemNotaCreateManyNotaInput = {
    id?: number
    ean: string
    nome: string
    qtd_esperada: number
    qtd_conferida?: number
  }

  export type ItemNotaUpdateWithoutNotaInput = {
    ean?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    qtd_esperada?: IntFieldUpdateOperationsInput | number
    qtd_conferida?: IntFieldUpdateOperationsInput | number
  }

  export type ItemNotaUncheckedUpdateWithoutNotaInput = {
    id?: IntFieldUpdateOperationsInput | number
    ean?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    qtd_esperada?: IntFieldUpdateOperationsInput | number
    qtd_conferida?: IntFieldUpdateOperationsInput | number
  }

  export type ItemNotaUncheckedUpdateManyWithoutNotaInput = {
    id?: IntFieldUpdateOperationsInput | number
    ean?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    qtd_esperada?: IntFieldUpdateOperationsInput | number
    qtd_conferida?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}
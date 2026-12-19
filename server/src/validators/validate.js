import { ApiError } from '../utils/ApiError.js';

/** Parses req[source] with a zod schema; the parsed value replaces it in req.valid[source]. */
export const validate = (schema, source = 'body') => (req, _res, next) => {
  const result = schema.safeParse(req[source] ?? {});
  if (!result.success) {
    const details = result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }));
    return next(ApiError.badRequest(details[0]?.message || 'Invalid input', details));
  }
  req.valid = { ...req.valid, [source]: result.data };
  next();
};

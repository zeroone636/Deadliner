export const isString = (body: any, fields: string[]) => {
  return fields.every((field) => typeof body?.[field] === "string");
};

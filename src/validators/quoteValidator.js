const { z } = require("zod");

const quoteRequestSchema = z.object({
  arrivalDate: z.string().min(1, "arrivalDate is required"),
  returnDate: z.string().min(1, "returnDate is required"),
  carParkId: z.string().min(1, "carParkId is required"),
});

function buildValidationError(issues) {
  const errors = issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));
  const error = new Error("Validation failed");
  error.statusCode = 400;
  error.details = errors;
  return error;
}

function validateQuoteRequest(body) {
  const parsed = quoteRequestSchema.safeParse(body);
  if (!parsed.success) {
    throw buildValidationError(parsed.error.issues);
  }

  const { arrivalDate, returnDate, carParkId } = parsed.data;

  const arrival = new Date(arrivalDate);
  const ret = new Date(returnDate);

  const dateIssues = [];

  if (Number.isNaN(arrival.getTime())) {
    dateIssues.push({
      path: ["arrivalDate"],
      message: "arrivalDate must be a valid date",
    });
  }

  if (Number.isNaN(ret.getTime())) {
    dateIssues.push({
      path: ["returnDate"],
      message: "returnDate must be a valid date",
    });
  }

  if (dateIssues.length === 0 && ret.getTime() <= arrival.getTime()) {
    dateIssues.push({
      path: ["returnDate"],
      message: "returnDate must be after arrivalDate",
    });
  }

  if (dateIssues.length > 0) {
    throw buildValidationError(dateIssues);
  }

  return {
    arrivalDate,
    returnDate,
    carParkId,
  };
}

module.exports = {
  quoteRequestSchema,
  validateQuoteRequest,
};

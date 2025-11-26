const { validateQuoteRequest } = require("../validators/quoteValidator");

async function createQuote(req, res, next) {
  try {
    const data = validateQuoteRequest(req.body);

    const dailyRate = 10;
    const nights =
      (new Date(data.returnDate) - new Date(data.arrivalDate)) /
      (1000 * 60 * 60 * 24);

    const days = Math.max(1, Math.ceil(nights || 1));
    const amount = days * dailyRate;

    const quote = {
      carParkId: data.carParkId,
      arrivalDate: data.arrivalDate,
      returnDate: data.returnDate,
      days,
      dailyRate,
      currency: "GBP",
      amount,
    };

    res.status(201).json({ quote });
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({
        error: err.message,
        details: err.details ?? undefined,
      });
    }
    next(err);
  }
}

module.exports = {
  createQuote,
};

/**
 * Global Request-Response Logger Middleware
 */
const logger = (req, res, next) => {

  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;

    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
       //HTTP Method     //Endpoint       //status code      //Response time 
    );
  });

  next();
};

module.exports = logger;

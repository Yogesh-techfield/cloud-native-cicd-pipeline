const { app } = require('./server');

const port = Number(process.env.PORT || 8080);

app.listen(port, () => {
  console.log(`Cloud-native CI/CD app listening on port ${port}`);
});


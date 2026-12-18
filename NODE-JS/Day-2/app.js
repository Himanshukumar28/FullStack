const figlet = require('figlet');

figlet("Himanshu Kashyap", function (err, data) {
if (err) {
    console.log("Something went wrong...");
    console.dir(err);
    return;
}
console.log(data);
});


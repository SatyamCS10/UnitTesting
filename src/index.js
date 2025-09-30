const express = require('express');
const PORT = process.env.PORT || 3000;
const app = express();

const prepareAndStartServer = () => {
    app.listen(PORT, async () => {
        console.log(`Server is running on port ${PORT}`);
        
    });
}

prepareAndStartServer();
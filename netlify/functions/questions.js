const { initialQuestions } = require('./data/initialQuestions'); // We'll need to move data to a shared location or duplicate for now.

// Emulating a database for this demo
let questionsDB = [...initialQuestions];

exports.handler = async (event, context) => {
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Content-Type': 'application/json'
    };

    if (event.httpMethod === 'OPTIONS') {
        return { statusCode: 200, headers, body: '' };
    }

    try {
        if (event.httpMethod === 'GET') {
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(questionsDB)
            };
        }

        if (event.httpMethod === 'POST') {
            // Admin updating questions
            // In real app: Verify JWT Admin Token here
            const newQuestions = JSON.parse(event.body);
            questionsDB = newQuestions;

            return {
                statusCode: 200,
                headers,
                body: JSON.stringify({ message: "Questions updated successfully" })
            };
        }

        return { statusCode: 405, headers, body: 'Method Not Allowed' };

    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: error.message })
        };
    }
};

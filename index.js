const express = require('express');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Middleware
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Homepage route
app.get('/', async (req, res) => {
    try {
        console.log('Fetching records from HubSpot...');
        
         const objectId = '2-227499404';
        // const objectId = '2-245091127';

        
        console.log(`Trying object ID: ${objectId}`);
        
        const response = await axios.get(
            `https://api.hubapi.com/crm/v3/objects/${objectId}`,
            {
                headers: {
                    'Authorization': `Bearer ${process.env.ACCESS_TOKEN}`,
                    'Content-Type': 'application/json'
                },
                params: {
                    limit: 100,
					properties:'name,type,category'
                }
            }
        );
        
      //  console.log('Success! Response received');
      //  console.log('Number of records:', response.data.results?.length || 0);
        
        const records = response.data.results || [];

        res.render('homepage', { 
            title: 'HubSpot Integration Practicum',
            records: records 
        });
        
    } catch (error) {
        console.error('Error:', error.response?.data?.message || error.message);
    }
});

// Display form route (GET)
app.get('/update-cobj', (req, res) => {
    res.render('updates', { 
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' 
    });
});

// Handle form submission route (POST) - Fixed version
app.post('/update-cobj', async (req, res) => {
    try {
        // TODO: Replace {your-custom-object-id} with your actual custom object ID
        // TODO: Add your actual property names (name, type, category or whatever you named them)
        
        console.log('Form data received:', req.body);
        
        const response = await axios.post(
            `https://api.hubapi.com/crm/v3/objects/2-227499404`,
            {
                properties: {
                    name: req.body.name,
                    type: req.body.type,
                    category: req.body.category
                }
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.ACCESS_TOKEN}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        
        console.log('Record created successfully:', response.data);
        res.redirect('/');
    } catch (error) {
       //  console.error('Error creating record:', error.response?.data || error.message);
        res.status(500).send('Error creating record: ' + (error.response?.data?.message || error.message));
    }
});

// Start server
/*
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Test homepage: http://localhost:${PORT}/`);
    console.log(`Test form: http://localhost:${PORT}/update-cobj`);
});
*/
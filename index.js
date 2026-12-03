require('dotenv').config({ quiet: true });

const path = require('node:path');
const axios = require('axios');
const express = require('express');

const formTitle = 'Update Custom Object Form | Integrating With HubSpot I Practicum';
const fields = [
  { name: 'name', label: 'Name', maxLength: 100, placeholder: 'Snake plant' },
  { name: 'light_requirement', label: 'Light', maxLength: 100, placeholder: 'Bright indirect light' },
  { name: 'watering_notes', label: 'Watering notes', maxLength: 250, placeholder: 'Water when the soil is dry' }
];

function createApp({ token, objectType, apiUrl = 'https://api.hubapi.com' }) {
  const app = express();
  const api = axios.create({
    baseURL: apiUrl,
    headers: { Authorization: 'Bearer ' + token },
    timeout: 10000
  });
  const recordsPath = '/crm/v3/objects/' + encodeURIComponent(objectType);

  app.disable('x-powered-by');
  app.set('views', path.join(__dirname, 'views'));
  app.set('view engine', 'pug');
  app.use(express.static(path.join(__dirname, 'public')));
  app.use(express.urlencoded({ extended: false, limit: '8kb' }));
  app.locals.fields = fields;

  app.get('/', async (req, res, next) => {
    try {
      const { data } = await api.get(recordsPath, {
        params: {
          properties: fields.map(({ name }) => name).join(','),
          limit: 100,
          after: typeof req.query.after === 'string' ? req.query.after : undefined
        }
      });

      res.render('homepage', {
        title: 'Plant Care Library',
        plants: data.results,
        nextPage: data.paging?.next?.after
      });
    } catch (error) {
      next(error);
    }
  });

  app.get('/update-cobj', (req, res) => {
    res.render('updates', { title: formTitle, values: {} });
  });

  app.post('/update-cobj', async (req, res, next) => {
    const values = {};
    const errors = {};

    for (const { name, label, maxLength } of fields) {
      const value = req.body?.[name];
      values[name] = typeof value === 'string' ? value.trim() : '';
      if (!values[name] || values[name].length > maxLength) {
        errors[name] = label + ' must contain 1 to ' + maxLength + ' characters.';
      }
    }

    if (Object.keys(errors).length) {
      return res.status(422).render('updates', { title: formTitle, values, errors });
    }

    try {
      await api.post(recordsPath, { properties: values });
      res.redirect(303, '/');
    } catch (error) {
      if (error.response?.status === 400) {
        return res.status(422).render('updates', {
          title: formTitle,
          values,
          formError: 'HubSpot rejected this record. Check the property values and try again.'
        });
      }

      next(error);
    }
  });

  app.use((req, res) => {
    res.status(404).render('error', { title: 'Page not found', message: 'This page could not be found.' });
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);

    if (error.type === 'entity.too.large') {
      return res.status(413).render('error', { title: 'Form too large', message: 'Go back and shorten the form entries.' });
    }

    const upstreamStatus = error.response?.status;
    console.error('Request failed', { method: req.method, path: req.path, upstreamStatus, code: error.code });
    res.status(502).render('error', {
      title: 'HubSpot request failed',
      message: 'The app could not complete the HubSpot request. Check the app settings or try again shortly.'
    });
  });

  return app;
}

if (require.main === module) {
  const token = process.env.HUBSPOT_ACCESS_TOKEN?.trim();
  const objectType = process.env.HUBSPOT_OBJECT_TYPE?.trim();

  if (!token || !objectType) {
    console.error('Set HUBSPOT_ACCESS_TOKEN and HUBSPOT_OBJECT_TYPE in .env before starting the app.');
    process.exitCode = 1;
  } else {
    const port = process.env.PORT || 3000;
    createApp({ token, objectType }).listen(port, '127.0.0.1', () => {
      console.log('Plant Care Library is running at http://127.0.0.1:' + port);
    });
  }
}

module.exports = { createApp };

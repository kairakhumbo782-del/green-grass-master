
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
const { GoogleGenAI } = require('@google/genai');
const rateLimit = require('express-rate-limit');

const app = express();
app.set('trust proxy', 1);
app.use((req, res, next) => {
    console.log('Incoming request:', req.method, req.url);
          next();
                });


                app.use(cors());
                app.use(express.json({ limit: '15mb' }));
                app.use('/api/', rateLimit({
                      windowMs: 15 * 60 * 1000,
                              max: 10,
                                        message: { error: 'Too many requests. Please try again later.' },
                                                  }));


                                                  const openai = new OpenAI({
                                                    apiKey: process.env.OPENAI_API_KEY,
                                                      });
                                                      const gemini = new GoogleGenAI({
                                                          apiKey: process.env.GEMINI_API_KEY,
                                                          });

                                                    async function analyseImage(imageBase64, mimeType, instructions) {
                                                        if (!imageBase64 || !mimeType) {
                                                            throw new Error('An image and image type are required.');
                                                              }

                                                                if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) {
                                                                    throw new Error('Please upload a JPEG, PNG, or WEBP image.');
                                                                      }

                                                                        // Try Gemini first
                                                                          if (process.env.GEMINI_API_KEY) {
                                                                              try {
                                                                                    const response = await gemini.models.generateContent({
                                                                                            model: 'gemini-3.5-flash-lite',
                                                                                                    contents: [{
                                                                                                              role: 'user',
                                                                                                                        parts: [
                                                                                                                                    { text: instructions },
                                                                                                                                                {
                                                                                                                                                              inlineData: {
                                                                                                                                                                              mimeType,
                                                                                                                                                                                              data: imageBase64,
                                                                                                                                                                                                            },
                                                                                                                                                                                                                        },
                                                                                                                                                                                                                                  ],
                                                                                                                                                                                                                                          }],
                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                      const result = response.text;

                                                                                                                                                                                                                                                            if (result) {
                                                                                                                                                                                                                                                                    console.log('Plant analysis completed using Gemini.');
                                                                                                                                                                                                                                                                            return result;
                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                      } catch (error) {
                                                                                                                                                                                                                                                                                            console.error('Gemini failed:', error.message);
                                                                                                                                                                                                                                                                                            console.log('Gemini API key loaded:', !!process.env.GEMINI_API_KEY);
                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                   /* // Use OpenAI as the paid fallback
                                                                                                                                                                                                                                                                                                      if (process.env.OPENAI_API_KEY) {
                                                                                                                                                                                                                                                                                                          const response = await openai.responses.create({
                                                                                                                                                                                                                                                                                                                model: 'gpt-4.1-mini',
                                                                                                                                                                                                                                                                                                                      input: [{
                                                                                                                                                                                                                                                                                                                              role: 'user',
                                                                                                                                                                                                                                                                                                                                      content: [
                                                                                                                                                                                                                                                                                                                                                { type: 'input_text', text: instructions },
                                                                                                                                                                                                                                                                                                                                                          {
                                                                                                                                                                                                                                                                                                                                                                      type: 'input_image',
                                                                                                                                                                                                                                                                                                                                                                                  image_url: `data:${mimeType};base64,${imageBase64}`,
                                                                                                                                                                                                                                                                                                                                                                                            },
                                                                                                                                                                                                                                                                                                                                                                                                    ],
                                                                                                                                                                                                                                                                                                                                                                                                          }],
                                                                                                                                                                                                                                                                                                                                                                                                              });

                                                                                                                                                                                                                                                                                                                                                                                                                  return response.output_text;
                                                                                                                                                                                                                                                                                                                                                                                                                    }*/

                                                                                                                                                                                                                                                                                                                                                                                                                      throw new Error(
                                                                                                                                                                                                                                                                                                                                                                                                                          'Plant diagnosis is temporarily unavailable. Please try again later.'
                                                                                                                                                                                                                                                                                                                                                                                                                          );
                                                                                                                                                                                                                                                                                                                                                                                                                    
                                                                                                                                                                                                                                                                                                                                                                                                                  }
                                                                                                                              app.get('/', (req, res) => {
                                                                                                                                res.json({ message: 'Green Grass Master AI server is running.' });
                                                                                                                                });

                                                                                                                                app.post('/api/identify-plant', async (req, res) => {
                                                                                                                                  try {
                                                                                                                                      const { imageBase64, mimeType, language = 'English' } = req.body;

                                                                                                                                          const result = await analyseImage(
                                                                                                                                                imageBase64,
                                                                                                                                                      mimeType,
                                                                                                                                                            `Identify the main plant in this photograph. Respond in ${language}.
                                                                                                                                                            Give the common name, scientific name, plant category, estimated identification confidence,
                                                                                                                                                            watering needs, sunlight needs, soil preferences, and general care advice.
                                                                                                                                                            If the image is unclear, say so. Never invent certainty.`
                                                                                                                                                                );

                                                                                                                                                                    res.json({ success: true, result });
                                                                                                                                                                      } catch (error) {
                                                                                                                                                                          console.error('Plant identification error:', error.message);
                                                                                                                                                                          console.error(error);
                                                                                                                                                                              res.status(500).json({
                                                                                                                                                                                    success: false,
                                                                                                                                                                                          error: 'Plant identification failed. Please try again.',
                                                                                                                                                                                              });
                                                                                                                                                                                                }
                                                                                                                                                                                                });

                                                                                                                                                                                                app.post('/api/analyze-disease', async (req, res) => {
                                                                                                                                                                                                  try {
                                                                                                                                                                                                      const { imageBase64, mimeType, language = 'English' } = req.body;

                                                                                                                                                                                                          const result = await analyseImage(
                                                                                                                                                                                                                imageBase64,
                                                                                                                                                                                                                      mimeType,
                                                                                                                                                                                                                            `Examine this plant photograph for possible diseases, pests, or visible damage.
                                                                                                                                                                                                                            Respond in ${language}. Give possible conditions, confidence, visible symptoms,
                                                                                                                                                                                                                            possible causes, recommended treatment, prevention, and urgency.
                                                                                                                                                                                                                            If evidence is insufficient, say so and request a clearer photograph.
                                                                                                                                                                                                                            This is preliminary guidance, not a confirmed diagnosis.
                                                                                                                                                                                                                            Recommend assessment by a local agricultural extension officer when appropriate.`
                                                                                                                                                                                                                                );

                                                                                                                                                                                                                                    res.json({ success: true, result });
                                                                                                                                                                                                                                      } catch (error) {
                                                                                                                                                                                                                                          console.error('Disease analysis error:', error.message);
                                                                                                                                                                                                                                          res.status(500).json({
                                                                                                                                                                                                                                            success: false,
                                                                                                                                                                                                                                              error: error.message || 'Plant identification failed.',
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                         }

                                                                                                                                                                                                                                                            })



                                                                                                                                                                                                                                                                const PORT = process.env.PORT || 3001;

                                                                                                                                                                                                                                                                app.listen(PORT, '0.0.0.0', () => {
                                                                                                                                                                                                                                                                  console.log(`Green Grass Master AI server running on port ${PORT}`);
                                                                                                                                                                                                                                                                  });

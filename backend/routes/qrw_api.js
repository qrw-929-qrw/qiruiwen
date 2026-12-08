// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const express = require('express');
const qrwAuthController = require('../controllers/qrw_auth_controller');
const qrwSongController = require('../controllers/qrw_song_controller');
const qrwPlaylistController = require('../controllers/qrw_playlist_controller');
const qrwBannerController = require('../controllers/qrw_banner_controller');
const qrwFavoriteController = require('../controllers/qrw_favorite_controller');
const qrwAdminController = require('../controllers/qrw_admin_controller');
const qrwAiController = require('../controllers/qrw_ai_controller');
const { qrwAuth, qrwAdminAuth } = require('../middlewares/qrw_auth');

const qrwRouter = express.Router();

qrwRouter.get('/banners', qrwBannerController.qrwList);

qrwRouter.get('/songs', qrwSongController.qrwList);
qrwRouter.get('/songs/hot', qrwSongController.qrwHot);
qrwRouter.get('/songs/categories', qrwSongController.qrwCategories);
qrwRouter.get('/songs/search', qrwSongController.qrwSearch);
qrwRouter.get('/songs/:id', qrwSongController.qrwDetail);
qrwRouter.get('/songs/:id/comments', qrwSongController.qrwCommentList);
qrwRouter.post('/songs/:id/comments', qrwAuth, qrwSongController.qrwCommentCreate);

qrwRouter.get('/playlists', qrwPlaylistController.qrwList);
qrwRouter.get('/playlists/:id', qrwPlaylistController.qrwDetail);

qrwRouter.post('/user/register', qrwAuthController.qrwRegister);
qrwRouter.post('/user/login', qrwAuthController.qrwLogin);
qrwRouter.get('/user/profile', qrwAuth, qrwAuthController.qrwProfile);
qrwRouter.put('/user/profile', qrwAuth, qrwAuthController.qrwUpdateProfile);
qrwRouter.get('/user/favorites', qrwAuth, qrwFavoriteController.qrwList);
qrwRouter.post('/user/favorites/:songId', qrwAuth, qrwFavoriteController.qrwAdd);
qrwRouter.delete('/user/favorites/:songId', qrwAuth, qrwFavoriteController.qrwRemove);

qrwRouter.post('/ai/chat', qrwAiController.qrwChat);

qrwRouter.get('/admin/songs', qrwAuth, qrwAdminAuth, qrwAdminController.qrwSongList);
qrwRouter.post('/admin/songs', qrwAuth, qrwAdminAuth, qrwAdminController.qrwSongCreate);
qrwRouter.put('/admin/songs/:id', qrwAuth, qrwAdminAuth, qrwAdminController.qrwSongUpdate);
qrwRouter.delete('/admin/songs/:id', qrwAuth, qrwAdminAuth, qrwAdminController.qrwSongRemove);

qrwRouter.get('/admin/playlists', qrwAuth, qrwAdminAuth, qrwAdminController.qrwPlaylistList);
qrwRouter.post('/admin/playlists', qrwAuth, qrwAdminAuth, qrwAdminController.qrwPlaylistCreate);
qrwRouter.put('/admin/playlists/:id', qrwAuth, qrwAdminAuth, qrwAdminController.qrwPlaylistUpdate);
qrwRouter.delete('/admin/playlists/:id', qrwAuth, qrwAdminAuth, qrwAdminController.qrwPlaylistRemove);

qrwRouter.get('/admin/users', qrwAuth, qrwAdminAuth, qrwAdminController.qrwUserList);
qrwRouter.put('/admin/users/:id', qrwAuth, qrwAdminAuth, qrwAdminController.qrwUserUpdate);
qrwRouter.delete('/admin/users/:id', qrwAuth, qrwAdminAuth, qrwAdminController.qrwUserRemove);

qrwRouter.get('/admin/stat/overview', qrwAuth, qrwAdminAuth, qrwAdminController.qrwStatOverview);

module.exports = qrwRouter;

// import express from "express";
// const playlistRoute = express.Router();
// import * as joiSchemaValidation from '../middleware/joiSchemaValidation';
// import * as auth from "../middleware/auth";
// import { playlistController } from "../controllers/playlistController";
// import { addPlayList,addToPlayList } from "../apiSchema/playListSchema";



// let PlaylistController = new playlistController

// playlistRoute.get("/myPlaylist",auth.validateTokenByRole,PlaylistController.myPlaylist)
// playlistRoute.post("/addPlaylist",joiSchemaValidation.validateBody(addPlayList),auth.validateTokenByRole,PlaylistController.addPlaylist)
// playlistRoute.post("/addToPlaylist",joiSchemaValidation.validateBody(addToPlayList),auth.validateTokenByRole,PlaylistController.addToPlaylist)
// playlistRoute.put("/deletePlaylist",auth.validateTokenByRole,PlaylistController.deletePlaylist)
// playlistRoute.put("/deleteFromPlaylist",auth.validateTokenByRole,PlaylistController.deleteFromPlaylist)
// playlistRoute.put("/updatePlaylist",auth.validateTokenByRole,PlaylistController.updatePlaylist)
// playlistRoute.get("/playlistDetails",auth.validateTokenByRole,PlaylistController.playlistDetails)




// export default playlistRoute;
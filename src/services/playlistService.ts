// import * as  constants from "../utils/constant";
// import _ from "lodash";
// const Sequelize = require('sequelize');
// var Op = Sequelize.Op;
// const moment = require('moment');
// import { msg } from "../utils/message";
// import { favouriteModel } from "../models/favourite";
// import { contentModel } from "../models/content";
// import { playlistModel } from "../models/ownerTenantMapModel";
// export class playlistService {

//     constructor() { }

//     public async list(user: any, params: any) {
//         try {
//             let list = await favouriteModel.findOne({
//                 where:{
//                     userId: user.uid
//                 },
//             raw:true
//             })
//             list.contentList = [];
//             let searchQuery ={}
//             if(params.searchKey){
//                 searchQuery =   {
//                     contentTitle: {
//                         [Op.iLike]: `%${params.searchKey}%`
//                     }
//                 }
//             }
//             if(list && list.contentIds.length>0){
//                 let contentList = await contentModel.findAll({
//                     where:{
//                         [Op.and]:[
//                             {id:{[Op.in]:list.contentIds}},
//                             searchQuery
//                         ]

//                     }
                    
//                 })
//                 list.contentList = contentList
//                 if(list.contentIds.length != contentList.length && !params.searchKey){
//                     let arr =  contentList.filter(e => {
//                         return !list.contentIds.some(item => item.id === e);
//                      });
//                     let updatedArr = arr.map(i=>i.id)
//                     let reverseArr = updatedArr.reverse()
//                     await favouriteModel.update({contentIds:reverseArr},{where:{id:list.id}})
//                     list.contentIds = reverseArr
//                 }
//             }
//             return list
//         }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }

//     public async myPlaylist(user:any){
//         try {
//             let myPlayLists = await playlistModel.findAndCountAll({
//                 where:{userId: user.uid}
//             })
//             return myPlayLists
//     }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }
//     public async addPlayList(user: any, params: any) {
//         try {
//             let object = <any>{
//                 title: params.title,
//                 description: params.description,
//                 userId: user.uid,
//                 contentIds:[]
//             }
//             if(params.image){
//                 object.image = params.image
//             }
//             let add = await playlistModel.create(object)
//             return add
//     }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }
//     public async addToPlayList(user: any, params: any) {
//         try {
//             let list = await playlistModel.findOne({
//                 where:{
//                     id:params.id,
//                     userId: user.uid
//                 },
//             raw:true
//             })
//             if(!list){
//                 throw new Error(msg.PLAYLIST_NOT_FOUND)
//             }
//              let contentDetail = await contentModel.findAll({
//                 where:{id:{[Op.in]:params.contentIds}},
//                 raw:true
//             })
//             if(contentDetail.length>0){
//                 let validContentIds =  contentDetail.map(i=>i.id)
//                 for(let x of validContentIds){
//                     let contentIndex = list.contentIds.findIndex(i=> i == x)
//                     if(contentIndex<0){
//                         list.contentIds.push(x)
//                     }
//                 }
//             }else{
//                 throw new Error(msg.CONTENT_DOES_NOT_EXISTS)
//             }
//             console.log(list.contentIds)
//             await playlistModel.update({ contentIds: list.contentIds }, { where: { id: list.id } })
//             return 
//         }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }

//     public async deletePlaylist(user: any, params: any) {
//         try {
//             let deletePlaylist = await playlistModel.destroy({where:{
//                 id:params.id,
//                 userId:user.uid
//             }})
//             if(!deletePlaylist){
//                 throw new Error(msg.PLAYLIST_NOT_FOUND)
//             }
//             return deletePlaylist
//     }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }

//     public async deleteFromPlaylist(user: any, params: any) {
//         try {
//             let list = await playlistModel.findOne({
//                 where:{
//                     id:params.id,
//                     userId: user.uid
//                 },
//             raw:true
//             })

//             if(list && list.contentIds.length>0){
//                 let contentIndex = list.contentIds.findIndex(i=> i == params.contentId)
//                 if(contentIndex>=0){
//                     list.contentIds.splice(contentIndex,1)
//                     await playlistModel.update({ contentIds: list.contentIds }, { where: { id: list.id } })
//                 }else{
//                     throw new Error(msg.CONTENT_NOT_FOUND)
//                 }
//             }else{
//                 throw new Error(msg.PLAYLIST_NOT_FOUND)
//             }
//     }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }

//     public async updatePlaylist(user: any, params: any) {
//         try {
//             let playlist = await playlistModel.findOne({
//                 where:{id:params.id, userId:user.uid},
//                 raw:true
//             })
//             if(!playlist){
//                 throw new Error(msg.PLAYLIST_NOT_FOUND)
//             }
//             let object = <any>{
//                 title: params.title ?params.title :playlist.title, 
//                 description: params.description ? params.description: playlist.description,
//                 image : params.image ? params.image : playlist.image
//             }
//             await playlistModel.update(object,{where:{id:params.id, user:user.uid}})
//             return 
//     }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }

//     public async playlistDetails(user: any,params:any) {
//         try {
//             let playlist = await playlistModel.findOne({
//                 where: {
//                     userId: user.uid,
//                     id:params.id

//                 },
//                 raw:true
//             })
//             if(!playlist){
//                 throw new Error(msg.PLAYLIST_NOT_FOUND)
//             }
//             playlist.contents = []
//             if(playlist && playlist.contentIds.length>0){
//                 let contentDetail = await contentModel.findAll({
//                     where: {id:{[Op.in]:playlist.contentIds}},
//                     order:[["contentTitle","ASC"]],
//                     raw:true
//                 })
//                 playlist.contents = contentDetail;
//                 console.log(contentDetail)
//                 console.log(playlist.contentIds)
//                 if(playlist.contentIds.length != contentDetail.length ){
//                     let arr =  playlist.contentIds.filter(e => {
//                         console.log(e)
//                         return contentDetail.some(item => item.id === e);
//                      });
//                     await playlistModel.update({contentIds:arr},{where:{id:params.id}})
//                     playlist.contentIds = arr
//                 }
//             }
//             return playlist

//         }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }
// }
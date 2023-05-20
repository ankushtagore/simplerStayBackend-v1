// import * as  constants from "../utils/constant";
// import _ from "lodash";
// const Sequelize = require('sequelize');
// var Op = Sequelize.Op;
// const moment = require('moment');
// import { msg } from "../utils/message";
// import { favouriteModel } from "../models/favourite";
// import { contentModel } from "../models/content";
// export class favouriteService {

//     constructor() { }

//     public async myList(user: any, params: any) {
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
//     public async addFavourite(user: any, params: any) {
//         try {
//             let list = await favouriteModel.findOne({
//                 where:{
//                     userId: user.uid
//                 },
//             raw:true
//             })
//             console.log(list)
//             if(list && list.contentIds.length>0){
//                 list.contentIds.push(params.id)
//                 console.log(list)
//                 await favouriteModel.update({contentIds:list.contentIds},{where:{id:list.id}})
//                 return 'updated'
//         }else{
//             let object = {
//                 userId: user.uid,
//                 contentIds:[params.id]
//             }
//            let resp = await favouriteModel.create(object)
//            console.log(resp)

//             return 'added'
//         }
//     }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }
//     public async deleteFavourite(user: any, params: any) {
//         try {
//             let list = await favouriteModel.findOne({
//                 where:{
//                     userId: user.uid
//                 },
//             raw:true
//             })
//             if(list && list.contentIds.length>0){
//                 let index = list.contentIds.findIndex(i => i == params.id)
//                 if(index>=0){
//                     list.contentIds.splice(index,1)
//                 }else{
//                     throw new Error(msg.ITEM_DOES_NOT_EXIST_FAVOURITE)
//                 }
//                 console.log(list)
//                 await favouriteModel.update({contentIds:list.contentIds},{where:{id:list.id}})
//                 return 'deleted'
//             }else{
//                 throw new Error(msg.FAVOURITE_EMPTY)
//             }

//     }
//         catch (err) {
//             throw new Error(err.message);
//         }
//     }
// }
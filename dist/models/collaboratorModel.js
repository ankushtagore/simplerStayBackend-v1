"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.collaboratorModel = void 0;
const sequelize_1 = require("sequelize");
const connection_1 = require("../connection");
exports.collaboratorModel = connection_1.sequelize.define("collaborator", {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    email: {
        type: sequelize_1.DataTypes.STRING,
        unique: true
    },
    userName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    phoneNumber: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    status: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        comment: '0=>pending,1=>active,2=>inactive,3=>deleted,4=>disApproved'
    },
    password: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    isEmailVerified: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    },
    emailOtpExpiry: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    isCompleted: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true
    },
    anonymusUser: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    },
    otp: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true
    },
    thumbnail: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    dateOfBirth: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: true
    },
    soberDate: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: true
    },
    gender: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: '0=>Male,1=>Female,2=>other,3=>declineToAnswer'
    },
    aboutMe: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    role: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: false,
        comment: '1=>counsellor,2=>content creators'
    },
    speaks: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING),
        allowNull: true
    },
    experience: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true
    },
    availability: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true,
        comment: "0->sunday...6->saturday"
    },
    treatmentSpecialities: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING),
        allowNull: true
    },
    stepStatus: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        comment: "0->onboarded, 1->PersonalDetails 2->OtherDetails,3->EducationDetail, 4->License&Certification,5->profilePic,6->completed"
    },
    profileSetupStep: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 0,
        comment: '0->signup only , 1->profile info, 2-> profilPic'
    },
    addictionIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    },
    amountSpentOnAddictions: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true
    },
    addictionStory: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true
    },
    profilePic: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    legalName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    preferredName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
    },
    preferredPronoun: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
    education: {
        type: sequelize_1.DataTypes.JSON,
        allowNull: true
    },
    license: {
        type: sequelize_1.DataTypes.JSON,
        allowNull: true
    },
    certificate: {
        type: sequelize_1.DataTypes.JSON,
        allowNull: true
    },
    speciality: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    },
    tagsIds: {
        type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
        allowNull: true
    },
    reviewToggle: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    tableName: "collaborator"
});
exports.collaboratorModel.sync({ alter: false }).then(() => __awaiter(void 0, void 0, void 0, function* () {
}));
//# sourceMappingURL=collaboratorModel.js.map
import { DataTypes } from "sequelize";
import { sequelize } from "../connection";

export const userModel: any = sequelize.define("users", {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    email: {
        type: DataTypes.STRING,
        unique: true
    },
    userName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true
    },
    status: {//applicable for all type of users
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: '2=>deleted,1=>active,0=>inactive,'
    },
    password: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    isEmailVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    emailOtpExpiry: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    isCompleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    anonymusUser: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    otp: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    thumbnail: {
        type: DataTypes.STRING,
        allowNull: true
    },
    dateOfBirth: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    soberDate: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    gender: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: '0=>Male,1=>Female,2=>other,3=>declineToAnswer'
    },
    aboutMe: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    role: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: true,
        // comment: '1=>User,2=>counsellor,3=>content creators'
    },
    speaks: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true
    },
    experience: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    availability: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: true,
        comment: "0->sunday...6->saturday"
    },
    treatmentSpecialities: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true
    },
    stepStatus: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: "0->onboarded, 1->PersonalDetails 2->OtherDetails,3->EducationDetail, 4->License&Certification,5->profilePic,6->completed"
    },
    profileSetupStep: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        comment: '0->signup only , 1->profile info, 2-> profilPic'
    },
    addictionIds: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: true
    },
    amountSpentOnAddictions: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    addictionStory: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    profilePic: {
        type: DataTypes.STRING,
        allowNull: true
    },
    soberDayCount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    lastDailyCheckin: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    sobrietyTitle: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    tagsIds: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: true
    },
    speciality: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: true
    },
    collaboratorStatus: {//applicable for all type of users
        type: DataTypes.INTEGER,
        defaultValue: 0,
        allowNull: false,
        comment: '0=>pending,1=>active,2=>inactive,3=>deleted,4=>disApproved'
    },
    contentCreatorStatus: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        allowNull: false,
        comment: '0=>pending,1=>active,2=>inactive,3=>deleted,4=>disApproved'
    },
    legalName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    preferredName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    preferredPronoun: {
        type: DataTypes.STRING,
        allowNull: true
    },
    education: {
        type: DataTypes.JSON,
        allowNull: true
    },
    license: {
        type: DataTypes.JSON,
        allowNull: true
    },
    certificate: {
        type: DataTypes.JSON,
        allowNull: true
    },
    reviewToggle: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
},
    {
        tableName: "users"
    }
);

userModel.sync({ alter: true }).then(async () => {
});


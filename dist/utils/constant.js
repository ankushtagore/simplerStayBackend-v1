"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GIF_TYPE = exports.GIF_STATUS = exports.sobrietyTitle = exports.ContentCreator_Status = exports.event_status = exports.notificationType = exports.COLLABORATOR_SPECIALITY_TYPE = exports.languageSpeaks = exports.COLLABORATOR_TYPE = exports.SOS_STATUS = exports.GENDER = exports.PROFILE_SETUP = exports.SOS_TYPE = exports.ROLE = exports.eventType = exports.withdrawRequestStatus = exports.roundOffTransactionStatus = exports.CACHING_TIME = exports.LEDGER_SUMMARY_LIST = exports.BANK_LIMIT = exports.MEETING_STATUS = exports.EVENT_TYPE = exports.BOOKING_TYPE = exports.MEETING_TYPE = exports.STEP_STATUS = exports.STATUS = exports.CAST_STATUS = exports.USER_STATUS = exports.SUB_ADMIN_STATUS = exports.MESSAGES = exports.ADMIN_ROLE = exports.permissions = exports.code = exports.defaultServerResponse = void 0;
exports.defaultServerResponse = {
    status: 400,
    success: false,
    message: '',
    body: {}
};
exports.code = {
    error_code: 400,
    access_denied: 403,
    unauthorized: 401
};
exports.permissions = {
    1: 'Dashboard',
    1.1: 'View',
    1.2: 'Edit',
    1.3: 'Add',
    1.4: 'Delete',
    2: 'User',
    2.1: 'View',
    2.2: 'Edit',
    2.3: 'Add',
    2.4: 'Delete',
    3: 'Sub-Admin',
    3.1: 'View',
    3.2: 'Edit',
    3.3: 'Add',
    3.4: 'Delete',
    4: 'Ledgers',
    4.1: 'View',
    4.2: 'Edit',
    4.3: 'Add',
    4.4: 'Delete',
    5: 'Content',
    5.1: 'View',
    5.2: 'Edit',
    5.3: 'Add',
    5.4: 'Delete',
    6: 'Payments',
    6.1: 'View',
    6.2: 'Edit',
    6.3: 'Add',
    6.4: 'Delete',
    7: 'Notification',
    7.1: 'View',
    7.2: 'Edit',
    7.3: 'Add',
    7.4: 'Delete',
    8: 'Referal',
    8.1: 'View',
    8.2: 'Edit',
    8.3: 'Add',
    8.4: 'Delete'
};
exports.ADMIN_ROLE = {
    admin: 1,
    subAdmin: 2
};
exports.MESSAGES = {
    'TOKEN_MISSING': 'token is missing',
    'invalid_Acc': 'invalid_Acc'
};
exports.SUB_ADMIN_STATUS = {
    inActive: 0,
    active: 1,
    deleted: 2,
};
exports.USER_STATUS = {
    inActive: 0,
    active: 1,
    deleted: 2,
};
exports.CAST_STATUS = {
    inActive: 0,
    active: 1,
    deleted: 2,
    decline: 3
};
exports.STATUS = {
    pending: 0,
    active: 1,
    inActive: 2,
    deleted: 3,
    disapproved: 4
};
exports.STEP_STATUS = {
    onboarded: 0,
    PersonalDetails: 1,
    OtherDetails: 2,
    EducationDetail: 3,
    LicenseAndCertification: 4,
    profilePic: 5,
    completed: 6
};
exports.MEETING_TYPE = {
    virtual: 0,
    local: 1
};
exports.BOOKING_TYPE = {
    pending: 0,
    completed: 1,
    cancel: 2
};
exports.EVENT_TYPE = {
    virtual: 0,
    local: 1
};
exports.MEETING_STATUS = {
    active: true,
    inactive: false
};
exports.BANK_LIMIT = 3;
exports.LEDGER_SUMMARY_LIST = 5;
exports.CACHING_TIME = 5 * 86400;
exports.roundOffTransactionStatus = {
    pending: 1,
    reject: 2,
    completed: 3,
    investment_queued: 4,
    investment_approved: 5,
    investment_cancelled: 6
};
exports.withdrawRequestStatus = {
    pending: 1,
    reject: 2,
    completed: 3,
    withdrawal_queued: 7,
    withdrawal_approved: 8,
    withdrawal_cancelled: 9
};
exports.eventType = {
    local: 1,
    virtual: 2
};
exports.ROLE = {
    user: 1,
    counselor: 2,
    contentCreater: 3,
    admin: 4
};
exports.SOS_TYPE = {
    message: 1,
    post: 2
};
exports.PROFILE_SETUP = {
    signUp: 0,
    profileInfo: 1,
    profilePic: 2
};
exports.GENDER = {
    Male: 0,
    Female: 1,
    other: 2,
    declineToAnswer: 3
};
exports.SOS_STATUS = {
    unAttended: 0,
    attended: 1
};
exports.COLLABORATOR_TYPE = {
    coach: 0,
    HealthAndWellness: 1,
    recoveryCenters: 2,
    ResourceCenters: 3,
    Counselors: 4
};
exports.languageSpeaks = [
    {
        id: 1,
        name: "English",
        abbrevation: "English"
    },
    {
        id: 2,
        name: "Spanish",
        abbrevation: "Spanish"
    },
    {
        id: 3,
        name: "French",
        abbrevation: "French"
    }
];
exports.COLLABORATOR_SPECIALITY_TYPE = [
    {
        id: 0,
        name: "Recovery Coachs",
    },
    {
        id: 1,
        name: "Health And Wellness",
    },
    {
        id: 2,
        name: "Recovery Centers",
    },
    {
        id: 3,
        name: "Resource Centers",
    },
    {
        id: 4,
        name: "Counselors",
    },
];
exports.notificationType = {
    acceptGroupRequest: 1,
    createPost: 2,
    addComment: 3,
    acceptProfileRequest: 4
};
exports.event_status = {
    deleted: 0,
    active: 1,
    inactive: 2
};
exports.ContentCreator_Status = {
    pending: 0,
    active: 1,
    inActive: 2,
    deleted: 3,
    disapproved: 4
};
exports.sobrietyTitle = [
    {
        id: 1,
        name: "Sobar",
        abbrevation: "Sobar"
    },
    {
        id: 2,
        name: "Clean",
        abbrevation: "Clean"
    },
    {
        id: 3,
        name: "Dry",
        abbrevation: "Dry"
    },
    {
        id: 4,
        name: "In Recovery",
        abbrevation: "In Recovery"
    },
    {
        id: 5,
        name: "Enlightened",
        abbrevation: "Enlightened"
    },
    {
        id: 6,
        name: "Clear Minded",
        abbrevation: "Clear Minded"
    },
    {
        id: 7,
        name: "Abstinent",
        abbrevation: "Abstinent"
    },
    {
        id: 8,
        name: "Teetotal",
        abbrevation: "Teetotal"
    },
    {
        id: 9,
        name: "Exploring",
        abbrevation: "Exploring"
    },
    {
        id: 10,
        name: "Living my Purpose",
        abbrevation: "Living my Purpose"
    }
];
exports.GIF_STATUS = {
    inActive: 0,
    active: 1,
    delete: 2
};
exports.GIF_TYPE = {
    soberCount: 1,
    celebration: 2
};
//# sourceMappingURL=constant.js.map
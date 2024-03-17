export const defaultServerResponse = {
    status: 400,
    success: false,
    message: '',
    body: {}
}

export const code = {
    error_code: 400,
    access_denied: 403,
    unauthorized: 401
}

export const permissions = {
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
}

export const ADMIN_ROLE = {
    admin: 1,
    subAdmin: 2
}

export const MESSAGES = {
    'TOKEN_MISSING': 'token is missing',
    'invalid_Acc': 'invalid_Acc'
}

export const SUB_ADMIN_STATUS = {
    inActive: 0,
    active: 1,
    deleted: 2,
}

export const USER_STATUS = {
    inActive: 0,
    active: 1,
    deleted: 2,
}

export const CAST_STATUS = {
    inActive: 0,
    active: 1,
    deleted: 2,
    decline: 3
}
export const STATUS = {
    pending: 0,
    active: 1,
    inActive: 2,
    deleted: 3,
    disapproved: 4
}

export const STEP_STATUS = {
    onboarded: 0,
    PersonalDetails: 1,
    OtherDetails: 2,
    EducationDetail: 3,
    LicenseAndCertification: 4,
    profilePic: 5,
    completed: 6

}

export const MEETING_TYPE = {
    virtual: 0,
    local: 1
}


export const BOOKING_TYPE = {
    pending: 0,
    completed: 1,
    cancel: 2
}
export const EVENT_TYPE = {
    virtual: 0,
    local: 1
}
export const MEETING_STATUS = {
    active: true,
    inactive: false
}


export const BANK_LIMIT = 3
export const LEDGER_SUMMARY_LIST = 5;

export const CACHING_TIME = 5 * 86400

export const roundOffTransactionStatus = {
    pending: 1,
    reject: 2,
    completed: 3,
    investment_queued: 4,
    investment_approved: 5,
    investment_cancelled: 6
}

export const withdrawRequestStatus = {
    pending: 1,
    reject: 2,
    completed: 3,
    withdrawal_queued: 7,
    withdrawal_approved: 8,
    withdrawal_cancelled: 9
}

export const eventType = {
    local: 1,
    virtual: 2
}

export const ROLE = {
    user: 1,
    counselor: 2,
    contentCreater: 3,
    admin: 4
}

export const SOS_TYPE = {
    message: 1,
    post: 2
}

export const PROFILE_SETUP = {
    signUp: 0,
    profileInfo: 1,
    profilePic: 2
}

export const GENDER = {
    Male: 0,
    Female: 1,
    other: 2,
    declineToAnswer: 3
}

export const SOS_STATUS = {
    unAttended: 0,
    attended: 1
}

export const COLLABORATOR_TYPE = {
    coach: 0,
    HealthAndWellness: 1,
    recoveryCenters: 2,
    ResourceCenters: 3,
    Counselors: 4
}
export const languageSpeaks = [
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
]
export const COLLABORATOR_SPECIALITY_TYPE = [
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
]


export const notificationType = {
    acceptGroupRequest: 1,
    createPost: 2,
    addComment: 3,
    acceptProfileRequest: 4
}

export const event_status = {
    deleted: 0,
    active: 1,
    inactive: 2
}

export const ContentCreator_Status = {
    pending: 0,
    active: 1,
    inActive: 2,
    deleted: 3,
    disapproved: 4
}

export const sobrietyTitle = [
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
]


export const GIF_STATUS = {
    inActive: 0,
    active: 1,
    delete: 2
}

export const GIF_TYPE = {
    soberCount: 1,
    celebration: 2
}



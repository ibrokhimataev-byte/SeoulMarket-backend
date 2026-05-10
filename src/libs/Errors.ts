export enum HttpCode {
    OK = 200,
    CREATED = 201,
    NOT_MODIFIED = 304,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    INTERNAL_SERVER_ERROR = 500,
}

export enum Message {
    SOMETHING_WENT_WRONG = "Something went wrong!",
    NO_DATA_FOUND = "No data found!",
    CREATE_FAILED = "Create operation failed!",
    UPDATE_FAILED = "Update operation failed!",
    
    USED_NICK_PHONE = "You are inserting already used nick or phone!",
    TOKEN_CREATION_FAILED = "Token creation failed, Please try again!",
    NO_MEMBER_NICK = "NO member with that member nick!",
    BLOCKED_USER = "You have been blocked, contact restaurant",
    WRONG_PSSWORD = "Wrong password, pleace try again!",
    NOT_AUTHENTICATED = "You are not authenticated, Please login first!",
  
}

class Errors extends Error {
    public code: HttpCode;
    public message: Message;

    static standart = {
        code: HttpCode.INTERNAL_SERVER_ERROR,
        message: Message.SOMETHING_WENT_WRONG,
    }
    
    constructor(statusCode: HttpCode, statusMessage: Message) {
        super();
        this.code = statusCode;
        this.message = statusMessage;
    }
}

export default Errors;

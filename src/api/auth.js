import api from "./axios";
import apiRes from "./axiosRes";

// 📝 Register
export const registerUser = (data) => {
    return api.post("/api/v1/user/register", data);
};

// 🔐 Register OTP Verify
export const verifyRegisterOtp = (data) => {
    return api.post("/api/v1/user/registerVerify", data);
};

// 🔑 Login
export const loginUser = (data) => {
    return api.post("/api/v1/user/login", data);
};

// 🔓 Login OTP Verify
export const verifyLoginOtp = (data) => {
    return api.post("/api/v1/user/verifyUser", data);
};

// 👤 Get Profile (Protected)
export const getProfile = () => {
    return api.get("/api/v1/user/getProfile", {});
};

// 👤 Get Profile (Protected)
export const getBuyInrDeposit = () => {
    return apiRes.get("/api/v1/user/getBuyInrDeposit", {});
};

// 👤 Get Wallet (Protected)
export const getWallet = () => {
    return api.get("/api/v1/user/getWallet", {});
};

// 👤 Get Wallet (Protected)
export const getTodayCommission = () => {
    return api.get("/api/v1/user/getTodayCommission", {});
};

// 🔒 Set INR Pin
export const setPinToInr = (data) => {
    return api.post("/api/v1/user/setPinToInr", data);
};

// 🔒 Set Token/USDT Pin
export const setPinToToken = (data) => {
    return api.post("/api/v1/user/setPinToToken", data);
};

// 📱 Get All QR Codes (Token/USDT)
export const getQrCodesToken = () => {
    return api.get("/api/v1/user/getAllQrCodes?isUpi=false");
};

// 📱 Get All QR Codes (UPI/INR)
export const getQrCodesUpi = () => {
    return api.get("/api/v1/user/getAllQrCodes?isUpi=true");
};

// // 💳 Create UPI
// export const createUpi = (data) => {
//     return api.post("/api/v1/user/createUpi", data);
// };

// 💳 Get UPI
export const getAllUpi = () => {
    return api.get("/api/v1/user/getAllUpi");
};

// 💳 Get UPI
export const getUpi = () => {
    return api.get("/api/v1/user/getUpi");
};

// 💳 Delete UPI
export const deleteUpi = (data) => {
    return api.post("/api/v1/user/deleteUpi", data);
};



// 💰 Create Deposit
export const createDeposit = (data) => {
    return api.post("/api/v1/user/createDeposit", data);
};


// 💰 Create Widthraw
export const createWithdraw = (data) => {
    return api.post("/api/v1/user/createWithdraw", data);
};


// 📜 Get Transaction List (Admin)
export const getTransactionList = (
    page = 1,
    limit = 100000,
    txType = "deposit",
    walletType = "USDT"
) => {
    return api.get(
        `/api/v1/user/getTransactionList?page=${page}&limit=${limit}&txType=${txType}&walletType=${walletType}`
    );
};

// 📜 Get Transaction List (Admin)
export const getUserSellList = (
    page = 1,
    limit = 100000,
    walletType = "USDT"
) => {
    return api.get(
        `/api/v1/user/getUserSellList?page=${page}&limit=${limit}&walletType=${walletType}`
    );
};

export const getP2PTransactions = (page, type) =>
    api.get(`/api/v1/user/getP2PTransactions?page=${page}&limit=100000&type=${type}`);

export const createOrUpdateKyc = (formData) => {
    return api.post("/api/v1/user/createOrUpdateKyc", formData, {
    });
};

export const getKyc = () => {
    return api.get("/api/v1/user/getKyc");
};

export const findUser = (data) => {
    return api.post("/api/v1/user/findUser", data);
};

// 💸 Create P2P Transfer
export const createP2PTransfer = (data) => {
    return api.post("/api/v1/user/createP2PTransfer", data);
};




export const uploadImage = (formData) => {
    return api.post("/api/v1/uploadImage", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

// ✏️ Update Profile Name
export const updateProfileApi = (data) => {
    return api.post("/api/v1/user/updateProfile", data);
};

// 🖼️ Update Image URL in user
export const updateImageApi = (data) => {
    return api.post("/api/v1/user/updateImage", data);
};

export const getQrCodesKyc = () => {
    return api.get("/api/v1/user/getAllQrCodes?isUpi=false&isKyc=true");
};


// 🚀 Create Sell Order (P2P)
export const createSellOrder = (data) => {
    return api.post("/api/v1/user/createSellOrder", data);
};

// 📦 Get All Pending Sell Orders
export const getPendingSellOrders = () => {
    return api.get("/api/v1/user/getPendingSellOrders");
};


export const requestBuyOrder = (data) => api.post("/api/v1/user/requestBuyOrder", data);

export const getMySaleRequests = (page) => api.get(`/api/v1/user/getRequestSellOrders?page=${page}&limit=100000`);
export const acceptBuyRequest = (data) => api.post("/api/v1/user/acceptBuyRequest", data);

export const raiseDispute = (data) => api.post("/api/v1/user/raiseDispute", data);



// 💰 Create USDT Deposit
export const createUsdtDeposit = (data) => {
    return api.post("/api/v1/user/createUsdtDeposit", data);
};

export const submitUsdtDepositProof = (data) => {
    return api.post("/api/v1/user/submitUsdtDepositProof", data);
};

// cancelUsdtDeposit
export const cancelUsdtDeposit = (data) => {
    return api.post("/api/v1/user/cancelUsdtDeposit", data);
};

// 🔥 INR list
// export const getBuyInrDepositList = (sortOrder = "asc") => {
//     return api.get(
//         `/api/v1/user/getBuyInrDepositList?sortOrder=${sortOrder}`
//     );
// };

// 🔥 INR buy
export const processBuyInrDeposit = (data) => {
    return api.post("/api/v1/user/processBuyInrDeposit", data);
};

// 🏪 Get P2P Buy/Sell List
// export const getP2PBuyOrSellList = (page = 1, txType = 'BUY') =>
//     api.get(`/api/v1/user/getP2PBuyOrSellList?page=${page}&limit=10&txType=${txType}`);


// 💸 Get Fund Transfer Options
export const getFoundTransferOptions = () => {
    return api.get("/api/v1/user/getFoundTransferOptions");
};

// 🖼️ Get All Banners
export const getAllBanner = () => {
    return api.get("/api/v1/user/getAllBanner");
};

// 💳 Create UPI
export const createUpi = (data) => {
    return api.post("/api/v1/user/createUpi", data);
};

// 🏦 Create Bank
export const createBank = (data) => {
    return api.post("/api/v1/user/createBank", data);
};

// 🏦 Get Bank
export const getBank = () => {
    return api.get("/api/v1/user/getBank");
};

// 🏦 Get All Bank
export const getAllBank = () => {
    return api.get("/api/v1/user/getAllBank");
};

// 📤 Submit Sell Order
export const submitSellOrder = (data) => {
    return api.post("/api/v1/user/saveSellInWallet", data);
};


export const submitInrDepositProof = (data) => {
    return api.post("/api/v1/user/submitInrDepositProof", data);
};

export const cancelBuyInrDeposit = (data) => {
    return api.post("/api/v1/user/cancelBuyInrDeposit", data);
};

// 🛒 Save Buy Request
export const saveBuyRequest = (data) => {
    return api.post("/api/v1/user/saveBuyRequest", data);
};

// 💰 Save Sell Request
export const saveSellRequest = (data) => {
    return api.post("/api/v1/user/saveSellRequest", data);
};

export const getOrCreateP2PTransaction = (data) => {
    return api.get("/api/v1/user/getOrCreateP2PTransaction", {
        params: data,
    });
};

export const getNotificationList = (data) => {
    return api.get("/api/v1/user/getNotificationList", {
        params: data,
    });
};

export const getSellById = (data) => {
    return api.get("/api/v1/user/getSellById", {
        params: data,
    });
};

export const getDepositById = (data) => {
    return api.get("/api/v1/user/getDepositById", {
        params: data,
    });
};

export const getP2PById = (data) => {
    return api.get("/api/v1/user/getP2PById", {
        params: data,
    });
};

export const getP2PExist = (data) => {
    return api.get("/api/v1/user/getP2PExist", {
        params: data,
    });
};

export const cancelP2PTransaction = (data) => {
    return api.post("/api/v1/user/cancelP2PTransaction", data);
};
export const readNotification = (data) => {
    return apiRes.post("/api/v1/user/readNotification", data);
};

export const releaseAmountRejectOrApprove = (data) => {
    return api.post("/api/v1/user/releaseAmountRejectOrApprove", data);
};


export const getReferralChainList = ({ search = "", page = 1, limit = 100000 }) =>
    api.get(`/api/v1/user/getReferralChainList`, {
        params: { search, page, limit },
    });


// 🔄 Update UPI Status (Enable/Disable)
export const updateUpiStatus = (data) => {
    return api.post("/api/v1/user/updateUpiStatus", data);
};

// 🔄 Update Bank Status (Enable/Disable)
export const updateBankStatus = (data) => {
    return api.post("/api/v1/user/updateBankStatus", data);
};


// 🔐 Change Transaction PIN
export const changePin = (data) => {
    return api.post("/api/v1/user/changePin", data);
};

// 🔑 Forgot PIN — sends OTP
export const forgotPin = () => {
    return api.post("/api/v1/user/forgotPin");
};

// ✅ Forgot PIN Verify — token + otp + newPin + confirmPin
export const forgotPinVerify = (data) => {
    return api.post("/api/v1/user/forgotPinVerify", data);
};

export const applyAgentship = (data) => {
    return api.post("/api/v1/user/applyAgentship", data);
};

export const getAgentships = () => {
    return apiRes.get("/api/v1/user/getAgentships", {});
};

export const updateTeamMember = (data) => {
    return apiRes.post("/api/v1/user/updateTeamMember", data);
};

export const updateAgentshipSubmitted = (data) => {
    return apiRes.post("/api/v1/user/updateAgentshipSubmitted", data);
};

// 🔑 Forgot Password — send OTP to email
export const forgotPasswordApi = (data) => {
    return api.post("/api/v1/user/forgotPassword", data);
};

// ✅ Forgot Password Verify — token + otp + newPassword + confirmPassword
export const forgotPasswordVerifyApi = (data) => {
    return api.post("/api/v1/user/forgotPasswordVerify", data);
};

export const createSupportTicket = (data) => {
    return api.post("/api/v1/user/createSupportTicket", data);
};


export const getTicketById = (data) => {
    return apiRes.get("/api/v1/user/getTickeById", {
        params: data,
    });
};

export const getUserAllTickets = async () => {
    return apiRes.get("/api/v1/user/getUserAllTicketList");
};

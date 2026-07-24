import socket from "./socket"; // your socket instance

export const getBuyInrDepositList = (sortOrder) => {
    return new Promise((resolve, reject) => {

        socket.emit(
            "getBuyInrDepositList",
            { sortOrder },
            (response) => {

                if (response.status) {
                    resolve({ data: response });
                } else {
                    reject(response.message);
                }

            }
        );

    });
};

export const getP2PBuyOrSellList = (sortOrder) => {
    return new Promise((resolve, reject) => {

        socket.emit(
            "getP2PBuyOrSellList",
            { sortOrder },
            (response) => {

                if (response.status) {
                    resolve({ data: response });
                } else {
                    reject(response.message);
                }

            }
        );

    });
};
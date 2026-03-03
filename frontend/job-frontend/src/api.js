import { GraphQLClient } from "graphql-request";

const endpoint = "http://127.0.0.1:8000/graphql/";

export const getClient = () => {
    const token = localStorage.getItem("token");

    return new GraphQLClient(endpoint, {
        headers: token
            ? {
                Authorization: `JWT ${token}`,
            }
            : {},
    });
};
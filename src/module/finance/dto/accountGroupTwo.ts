
export type accountGroupTwoDto = {
    accountGroupOneName: string,
    code: string,
    accountGroupOneId: string
};

export type deleteAccountGroupTwoDto = {
    accountGroupOneId: string
}

export type updateAccountGroupTwoDto = {
    accountGroupTwoId: string;
    accountGroupOneId: string;
}

export type searchAccountGroupTwoDataDto = {
    search: string;
}

export type getAccountGroupTwoAllDataInThatCompanyDTO = {
    limit?: number;
    page?: number;
}


export type accountGroupTwoDto = {
    accountGroupTwoName: string,
    code: string,
    accountGroupOneId: string
};

export type deleteAccountGroupTwoDto = {
    accountGroupTwoId: string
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

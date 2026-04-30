
export type accountGroupOneDto = {
    accountGroupOneName: string,
    code: string,
    subAccountGroupId: string
};

export type deleteAccountGroupOneDto = {
    accountGroupOneId: string
}

export type updateAccountGroupOneDto = {
    accountGroupOneId: string;
    subAccountGroupId: string;
}

export type searchAccountGroupOneDataDto = {
    search: string;
}

export type getAccountGroupOneAllDataInThatCompanyDTO = {
    limit?: number;
    page?: number;
}


export type subAccountGroupDto = {
    subGroupName:string,
    code:string,
    accountGroupId:string   
};

export type deleteSubAccountGroupDto={
    subAccountGroupId:string
}

export type updateSubAccountGroupDto={
    subAccountGroupId: string;
    subGroupName?: string;
    code?: string;
    accountGroupId?:string;
}

export type searchSubAccountGroupDataDto={
    search:string;
}

export type getSubAccountGroupAllDataInThatCompanyDTO={
    limit?:number;
    page?:number;
}

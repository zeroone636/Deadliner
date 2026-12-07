import { createDocument, deleteDocument, listDocuments } from "../models/documentModel.ts"

export const getDocumentsList = async (userId: number) => {
    const data = await listDocuments(userId);

    return data?.rows;
}

export const createDocuments = async (userId: number, title: string, description: string, category: string, issue_date: Date, expire: Date) => {
    const data = await createDocument(userId, title, description, category, issue_date, expire)

    return data?.rows;
}

export const deleteDocuments = async (id: number, userId: number) => {
    const data = deleteDocument(id, userId);

    return data;
}
import { dbManager } from './firebase';

export type User = {
    displayName: string,
    email: string,
    pfpUrl?: string,
    roles: string[],
    uid: string,
    enrolled?: string[]
};

export const nullUser: User = {
    displayName: 'null',
    email: 'null',
    roles: [],
    uid: 'null'
};

export async function saveUser(user: User) {
    await dbManager.setDoc(['users', user.uid], user);
}

export async function getUser(uid: string) {
    const userDocument = await dbManager.getDoc(['users', uid]);
    return (userDocument.exists ? userDocument.data : nullUser) as User;
}
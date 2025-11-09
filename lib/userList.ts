import {useState} from "react";
import {User} from "@/lib/types";


export function useUsersList(initialUsers: User[] = []) {
	const [users, setUsers] = useState<User[]>(initialUsers)

	// Set Data
	const setData = (index: number, keyOrObject: keyof User | Partial<User>, value?: string) => {
		setUsers(prevUsers =>
			prevUsers.map((user, i) => {
				if (i !== index) return user

				// If object passed, merge it
				if (typeof keyOrObject === 'object') {
					return {...user, ...keyOrObject}
				}

				// If key-value pair, update single field
				return {...user, [keyOrObject]: value}
			})
		)
	}

	// Add user
	const addUser = (user: User) => {
		setUsers(prev => [...prev, user])
	}

	// Remove user
	const removeUser = (index: number) => {
		setUsers(prev => prev.filter((_, i) => i !== index))
	}

	return {
		users,
		setData,
		addUser,
		removeUser
	}
}
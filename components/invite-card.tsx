'use client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { PlusIcon, Trash, Users } from "lucide-react";
import { useUsersList } from "@/lib/userList";
import { json2csv } from 'json-2-csv';
import { ScrollArea } from "@/components/ui/scroll-area"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import {Textarea} from "@/components/ui/textarea";
import {useState} from "react";
import {sendMail} from "@/utils/sendmail";

export function InviteCard() {
	const [csv, setCsv] = useState<string>()
	const {users, setData, addUser, removeUser} = useUsersList()

	const generatePassword = (): string => {
		return Math.round((Math.random() * 90000) + 10000).toString()
	}

	const addUsersHandler = () => {
		addUser({
			name: '',
			email: '',
			password: generatePassword(),
			role: 'User'
		})
	}

	const convertToCsvHandler = () => {
		const generateCsv = json2csv(users);
		setCsv(generateCsv.toString())
	}

	const sendMailHandler = async () => {
		if (users.length === 0) return

		const results = []

		for (const user of users) {
			const result = await sendMail({
				to: {
					email: user.email,
					name: user.name
				},
				subject: 'Silk AI invitation',
				templateData: {
					password: user.password
				}
			})

			results.push(result)
		}

		// All emails sent sequentially
		console.log('All emails sent:', results)
		return results
	}

	return (
		<Card className="w-full">
			<CardContent>
				{users.length === 0 ?
					(
						<Empty className={'bg-neutral-800'}>
							<EmptyHeader>
								<EmptyMedia variant="icon">
									<Users/>
								</EmptyMedia>
								<EmptyTitle>No users</EmptyTitle>
								<EmptyDescription>There is no users yet</EmptyDescription>
							</EmptyHeader>
						</Empty>
					) : (
						<div className={'flex flex-col gap-4 bg-neutral-800 rounded-xl p-2'}>
							<ScrollArea className={'flex flex-col max-h-[500px] overflow-y-scroll pr-4'}>
								<div className={'flex flex-col gap-2'}>


							{users.map((user: any, i: number) => (
								<div key={i} className="flex gap-2">
									<div className="grid gap-2 w-full">
										<Input
											id="name"
											type="text"
											placeholder="Name"
											onChange={e => setData(i, 'name', e.target.value)}
											required
										/>
									</div>
									<div className="grid gap-2 w-full">
										<Input
											id="email"
											type="email"
											placeholder="m@example.com"
											onChange={e => setData(i, 'email', e.target.value)}
											required
										/>
									</div>
									<div className={''}>
										<Button onClick={() => removeUser(i)} variant={'outline'} size={'icon'}>
											<Trash />
										</Button>
									</div>
								</div>
							))}
								</div>
							</ScrollArea>
						</div>
					)
				}
				<div className={'flex items-center justify-center p-2'}>
					<Button onClick={() => addUsersHandler()} variant={'ghost'} className={''}>
						<PlusIcon/>
						<span>Add user</span>
					</Button>
				</div>
			</CardContent>
			<CardFooter className="flex-col gap-2">
				<Dialog>
					<DialogTrigger asChild>
						<Button onClick={() => convertToCsvHandler()} variant={'outline'} className="w-full">
							Submit
						</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>List of users</DialogTitle>
							<DialogDescription>
								Copy as CSV file to import
							</DialogDescription>
						</DialogHeader>
						<Textarea value={csv} className={'h-[200px]'} readOnly />
						<Button onClick={() => sendMailHandler()} variant={'outline'} className="w-full">
							Send Email Invitations
						</Button>
					</DialogContent>
				</Dialog>

			</CardFooter>
		</Card>
	)
}

import {
	Body,
	Button,
	Container,
	Head,
	Heading,
	Hr,
	Html,
	Link,
	pixelBasedPreset,
	Preview,
	Section,
	Tailwind,
	Text
} from '@react-email/components';
import {Row} from "@react-email/row";
import {Column} from "@react-email/column";


export const InvitationTemplate = ({name, email, password}: { name: string, email: string, password: string }) => (
	<Html>
		<Head/>
		<Tailwind config={{
			presets: [pixelBasedPreset],
			theme: {
				extend: {
					colors: {
						brand: "#007291",
					},
				},
			},
		}}>
			<Body className="bg-white font-linear">
				<Preview>Your login credentials for SRG AI Platform</Preview>
				<Container className="mx-auto my-0 max-w-[560px] px-0 pt-5 pb-12">
					<Heading
						className="text-[24px] tracking-[-0.5px] leading-[1.3] font-normal text-[#484848] pt-[17px] px-0 pb-0 text-center">
						Hello {name}, Welcome to SRG AI Platform
					</Heading>
					<Section className="py-[27px] px-0">
						<Button
							className="bg-[#225541] rounded font-semibold text-white text-[15px] no-underline text-center block py-[11px] px-[23px]"
							href="https://ai.sre.ge"
						>
							Login to SRG AI
						</Button>
					</Section>
					<Section className={'items-center text-center'}>
						<Row className={'w-full mx-auto text-center'}>
							<Column>
								<Text>User:</Text>
								<code
									className="font-mono font-bold px-1 py-px bg-[#dfe1e4] text-[#3c4149] text-[21px] tracking-[-0.3px] rounded">
									{email}
								</code>
							</Column>
							<Column>
								<Text>Password:</Text>
								<code
									className="font-mono font-bold px-1 py-px bg-[#dfe1e4] text-[#3c4149] text-[21px] tracking-[-0.3px] rounded">
									{password}
								</code>
							</Column>
						</Row>
					</Section>

					<Hr className="border-[#dfe1e4] mt-[42px] mb-[26px]"/>

					<Section className={'text-center mt-[42px]'}>
						<Text className="mb-[15px] mx-0 mt-0 leading-[1.4] text-[15px] text-[#EA4335] text-center">
							Please update password after first login
						</Text>
					</Section>

					<Hr className="border-[#dfe1e4] mt-[26px] mb-[26px]"/>
					<Section className={'text-center '}>
						<Link
							href="https://silkroad.ge"
							className="text-[#b4becc] text-[14px]"
						>
							Silkroad Group
						</Link>
					</Section>
				</Container>
			</Body>
		</Tailwind>
	</Html>
);

import { SessionEditor } from "../../../components/sessions/SessionScreens";
export default async function SessionPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <SessionEditor id={id} />; }

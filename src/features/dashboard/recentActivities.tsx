'use client'

import useCommits from "@/src/hooks/useCommits";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/src/components/ui/table"

const RecentActivities = () => {
    const username = localStorage.getItem('username');

    if (!username) {
        return (
            <div>
                errorrrrrrrrrrrrr
            </div>
        )
    }

    const { data, isLoading, isError } = useCommits(username);

    if (isLoading) {
        return <div className="text-white">Loading...</div>
    }

    if (isError) {
        return <div className="text-white">Error..</div>
    }

    if (!data) {
        return <div className="text-white">---</div>
    }

    return (
        <div className="w-full flex flex-col gap-5">
            <h1 className="text-2xl text-(--primary) font-semibold">Recent Activities</h1>
            <div className="border border-(--border) rounded-2xl">
                <Table className="text-(--text-primary) text-center text-[16px]">
                    <TableHeader>
                        <TableRow className="h-15 border-b border-(--border)">
                            <TableHead className="text-center">Project Name</TableHead>
                            <TableHead className="text-center">Commit</TableHead>
                            <TableHead className="text-center">Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data?.items.map((commitItem) => {
                            return (
                                <TableRow key={commitItem.commit.sha} className="h-15 border-b border-(--border) text-(--text-secondary)">
                                    <TableCell>{commitItem.repository.name}</TableCell>
                                    <TableCell>{commitItem.commit.message}</TableCell>
                                    <TableCell>{commitItem.commit.author.date}</TableCell>
                                </TableRow>
                            )
                        })
                        }
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default RecentActivities;
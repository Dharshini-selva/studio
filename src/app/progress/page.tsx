import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Award, BookOpen } from "lucide-react";

const progressSummary = [
  {
    title: "Lessons Completed",
    value: "3 / 10",
    icon: BookOpen,
  },
  {
    title: "Quiz Accuracy",
    value: "85%",
    icon: CheckCircle,
  },
  {
    title: "Achievements",
    value: "2",
    icon: Award,
  },
];

const learningHistory = [
  {
    date: "2024-07-20",
    activity: "Lesson 1: The Alphabet",
    status: "Completed",
    score: "N/A",
  },
  {
    date: "2024-07-21",
    activity: "Quiz: The Alphabet",
    status: "Completed",
    score: "90%",
  },
  {
    date: "2024-07-22",
    activity: "Lesson 2: Common Greetings",
    status: "Completed",
    score: "N/A",
  },
  {
    date: "2024-07-23",
    activity: "Lesson 3: Daily Essentials",
    status: "In Progress",
    score: "N/A",
  },
];

export default function ProgressPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-2 font-headline text-3xl font-bold text-primary md:text-4xl">
          Your Progress
        </h1>
        <p className="text-lg text-foreground/80">
          Track your learning journey and celebrate your milestones.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12">
        {progressSummary.map((item, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
              <item.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Learning History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Activity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {learningHistory.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.date}</TableCell>
                  <TableCell>{item.activity}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.status === "Completed" ? "default" : "secondary"
                      }
                      className={
                        item.status === "Completed" ? "bg-green-500/80" : ""
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{item.score}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

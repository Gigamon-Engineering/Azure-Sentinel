import { Octokit } from "@octokit/rest";
import "./stringExtenssions.js";
export declare function GetPRDetails(owner?: string, repo?: string, pull_number?: number | undefined): Promise<any>;
export declare function GetPullRequestFiles(client: Octokit, owner: string, repo: string, pull_number: number): Promise<{
    sha: string;
    filename: string;
    status: "added" | "removed" | "modified" | "renamed" | "copied" | "changed" | "unchanged";
    additions: number;
    deletions: number;
    changes: number;
    blob_url: string;
    raw_url: string;
    contents_url: string;
    patch?: string;
    previous_filename?: string;
}[]>;
export declare function GetDiffFiles(fileKinds: string[], fileTypeSuffixes?: string[], filePathFolderPreffixes?: string[], owner?: string, repo?: string, pull_number?: number | undefined): Promise<string[] | undefined>;
//# sourceMappingURL=gitHubWrapper.d.ts.map
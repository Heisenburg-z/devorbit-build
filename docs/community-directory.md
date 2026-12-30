# Community directory and skills assessments

The homepage at https://build.devorbit.co.za/ discovers reviewed open-source listings; the existing Build source project remains available for voluntary contributions only. The separate /assignments page links the selected Open Civic Directory sandbox (publish the standalone sandbox PR first to avoid an unavailable link). It does not collect private evidence; provide submission instructions directly with invitations.

## Publish a project

1. At /projects/submit, open the GitHub submission form and create a **public listing issue**. Build does not need a database, GitHub token, or new environment setting. The public repository already has Issues enabled. GitHub sign-in is required to create an issue.
2. Review the submission on GitHub: check the repository is public and has an explicit open-source license and contributor instructions. Confirm the submitter is authorized by the maintainer; reject spam, duplicates, and personal/private data. Do not publish anything from an issue automatically.
3. Add a reviewed entry to approvedProjects in lib/community.ts (name, root GitHub repository URL, description, primary category, technology stack, license, public maintainer GitHub handle). Leave infrastructure false/omitted for external projects. Optionally include a reviewed HTTPS public project website. Do not include private test addresses; describe previews accurately if general use is not available.
4. Run npm test, lint, typecheck and build. Submit a pull request for independent review. After a merge and deployment, confirm the project appears in the public directory and filters correctly; then close the issue with the listing link. Listing removal follows the same reviewed change path.

The initial listing is the public MIT-licensed Build infrastructure repository, not the recruitment project. Published entries do not imply security certification, employment, compensation or affiliation. Actual contributions are agreed with the relevant project maintainers.

## Assessment boundaries

Use one short, isolated, synthetic exercise per invitation, around 90 minutes. Assessments are unpaid and candidates own their work. Send task instructions, a realistic time expectation, acceptance criteria, scoring rubric, and how to submit privately. Assess correctness, reasoning, basic tests, and ability to explain decisions. Never collect public applications or identifiable assessment results via the directory's public issue forms. No unpaid client or production deliverables; no promise of employment. Funded assignments must have payment and scope agreed separately.

Standalone Build sign-in is optional for browsing and submitting listings. No additional credentials are needed for the directory, which is curated in source rather than self-published immediately.

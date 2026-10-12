export const authorsQuery = `
	query GetAuthors {
		authors(first: 1) {
			name
			intro
			bio
			picture {
				url
				width
				height
			}
		}
	}
`;

const PROJECT_BASIC_FRAGMENT = `
	fragment ProjectBasicDetails on Project {
		name
		slug
		metaDescription
		tags
		image {
			url
			width
			height
		}
	}
`;

export const projectsBasicQuery = `
	${PROJECT_BASIC_FRAGMENT}
	query GetProjects {
		projects {
			...ProjectBasicDetails
		}
	}
`;

export const projectQuery = `
	${PROJECT_BASIC_FRAGMENT}
	query GetProject($slug: String!) {
		project(where: { slug: $slug }) {
			...ProjectBasicDetails
			description
			demo
			sourceCode
		}
	}
`;

// Post Queries

const POST_BASIC_FRAGMENT = `
	fragment PostBasicDetails on Post {
		title
		slug
		date
		tags
		metaDescription
		coverImage {
			url
			width
			height
		}
		authors {
			name
		}
	}
`;

export const postsBasicQuery = `
	${POST_BASIC_FRAGMENT}
	query GetPosts {
		posts(orderBy: date_DESC) {
			...PostBasicDetails
		}
	}
`;

export const postQuery = `
	${POST_BASIC_FRAGMENT}
	query GetPost($slug: String!) {
		post(where: { slug: $slug }) {
			...PostBasicDetails
			content
			metaTags
		}
		posts(orderBy: date_DESC) {
			...PostBasicDetails
		}
	}
`;

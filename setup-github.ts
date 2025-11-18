import { Octokit } from '@octokit/rest';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

async function main() {
  try {
    const octokit = await getUncachableGitHubClient();
    
    // Get the authenticated user
    const { data: user } = await octokit.users.getAuthenticated();
    console.log(`Authenticated as: ${user.login}`);
    
    // Create the repository
    console.log('Creating repository: giggles-grove-website...');
    const { data: repo } = await octokit.repos.createForAuthenticatedUser({
      name: 'giggles-grove-website',
      description: 'Giggles Grove Daycare - Coming Soon Website (Franklin, IN)',
      private: false,
      auto_init: false
    });
    
    console.log(`Repository created successfully!`);
    console.log(`URL: ${repo.html_url}`);
    console.log(`Clone URL: ${repo.clone_url}`);
    console.log(`Git URL: ${repo.git_url}`);
    
    // Return the clone URL for git setup
    console.log('\n--- REPO_URL ---');
    console.log(repo.clone_url);
    console.log('--- END ---');
    
  } catch (error: any) {
    if (error.status === 422 && error.message?.includes('already exists')) {
      console.log('Repository already exists. Fetching details...');
      const octokit = await getUncachableGitHubClient();
      const { data: user } = await octokit.users.getAuthenticated();
      const { data: repo } = await octokit.repos.get({
        owner: user.login,
        repo: 'giggles-grove-website'
      });
      console.log(`URL: ${repo.html_url}`);
      console.log('\n--- REPO_URL ---');
      console.log(repo.clone_url);
      console.log('--- END ---');
    } else {
      console.error('Error:', error.message);
      throw error;
    }
  }
}

main();

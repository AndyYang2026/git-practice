pipeline {
    agent any

    stages {
        stage('拉取代码') {
            steps {
                git(
                    url: 'https://github.com/AndyYang2026/git-practice.git',
                    credentialsId: 'github-pat',
                    branch: 'main'
                )
            }
        }

        stage('构建') {
            steps {
                bat '''
                    echo "Pipeline 开始构建..."
                    git log --oneline
                    dir
                    echo "Pipeline 构建完成！"
                '''
            }
        }
    }
}

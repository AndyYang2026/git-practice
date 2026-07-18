pipeline {
    agent any

    environment {
        SITE_DIR = 'C:\\www\\mysite'
        VERSION_FILE = 'version.json'
    }

    stages {
        stage('拉取代码') {
            steps {
                echo '=== 拉取代码 ==='
                git(
                    url: 'https://github.com/AndyYang2026/git-practice.git',
                    credentialsId: 'github-pat',
                    branch: 'main'
                )
            }
        }

        stage('生成版本信息') {
            steps {
                echo '=== 生成版本信息 ==='
                bat """
                    echo { > ${VERSION_FILE}
                    echo   "version": "1.0.%BUILD_NUMBER%", >> ${VERSION_FILE}
                    echo   "buildTime": "%DATE% %TIME%", >> ${VERSION_FILE}
                    echo   "commitId": "%GIT_COMMIT:~0,7%" >> ${VERSION_FILE}
                    echo } >> ${VERSION_FILE}
                """
                bat "type ${VERSION_FILE}"
            }
        }

        stage('构建网站') {
            steps {
                echo '=== 构建网站（模拟）==='
                bat 'echo 网站文件已就绪'
                bat 'dir *.html *.css *.js *.json'
            }
        }

        stage('归档产物') {
            steps {
                echo '=== 归档网站产物 ==='
                archiveArtifacts artifacts: '*.html', fingerprint: true
                archiveArtifacts artifacts: '*.css', fingerprint: true
                archiveArtifacts artifacts: '*.js', fingerprint: true
                archiveArtifacts artifacts: '*.json', fingerprint: true
            }
        }

        stage('发布网站') {
            when {
                branch 'main'
            }
            steps {
                echo '=== 发布网站 ==='
                bat """
                    if not exist ${SITE_DIR} mkdir ${SITE_DIR}
                    copy /Y index.html ${SITE_DIR}\\
                    copy /Y style.css ${SITE_DIR}\\
                    copy /Y script.js ${SITE_DIR}\\
                    copy /Y version.json ${SITE_DIR}\\
                    echo 网站已发布到：${SITE_DIR}
                """
                bat "dir ${SITE_DIR}"
            }
        }
    }

    post {
        success {
            echo '✅ Day 21 实战项目构建成功！'
            echo '🌐 请用浏览器打开：C:\\www\\mysite\\index.html'
        }
        failure {
            echo '❌ 构建失败，请检查 Console Output'
        }
        always {
            cleanWs()
        }
    }
}

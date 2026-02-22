with open('d:/New folder/project/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

recent_activity = """
                    <!-- Recent Activity Section -->
                    <div class="recent-activity" style="margin-top: 2rem; border-top: 2px dashed #eee; padding-top: 1.5rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem;">
                        <div class="recent-lessons-container">
                            <h4 style="color: var(--primary); margin-bottom: 1rem; font-size: 1.1rem;"><i class="fas fa-history"></i> دروسك الأخيرة</h4>
                            <div id="recent-lessons-list" style="display: flex; flex-direction: column; gap: 10px;">
                                <div style="background: #f9f9f9; padding: 10px; border-radius: 12px; color: #999; font-size: 0.9rem; text-align: center; border: 1px dashed #ddd;">
                                    لم تكتمل أي دروس بعد
                                </div>
                            </div>
                        </div>
                        <div class="recent-badges-container">
                            <h4 style="color: var(--primary); margin-bottom: 1rem; font-size: 1.1rem;"><i class="fas fa-award"></i> أوسمتك</h4>
                            <div id="recent-badges-list" style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;">
                                <div style="background: #f9f9f9; padding: 10px; border-radius: 12px; color: #999; font-size: 0.9rem; text-align: center; border: 1px dashed #ddd; width: 100%;">
                                    في انتظار أول إنجاز!
                                </div>
                            </div>
                        </div>
                    </div>
"""

# Insert before the end of mastery-dashboard parent
target = '                        </div>\n                    </div>\n                </div>'
if target in content:
    new_content = content.replace(target, '                        </div>\n                    </div>\n' + recent_activity + '                </div>')
    with open('d:/New folder/project/index.html', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Dashboard updated successfully.")
else:
    print("Target not found in index.html")

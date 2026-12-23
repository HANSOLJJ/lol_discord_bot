// discord.ts의 로그인 실패 원인 표시 테스트
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { getLoginErrorDetail, LoginRequiredError } from './discord.ts'

describe('getLoginErrorDetail', () => {
  it('SDK가 거절한 { code, message } 객체에서 코드와 문구를 꺼낸다', () => {
    const cause = { code: 4002, message: 'Already authenticated' }
    assert.equal(getLoginErrorDetail(new LoginRequiredError('로그인', { cause })), '4002 Already authenticated')
  })

  it('네트워크 오류와 HTTP 상태, 예상하지 못한 오류도 표시한다', () => {
    const network = new LoginRequiredError('연결', { cause: new TypeError('Failed to fetch') })
    assert.equal(getLoginErrorDetail(network), 'Failed to fetch')
    assert.equal(getLoginErrorDetail(new LoginRequiredError('로그인', { cause: 'HTTP 502' })), 'HTTP 502')
    assert.equal(getLoginErrorDetail(new Error('frame_id query param is not defined')), 'frame_id query param is not defined')
  })
})
